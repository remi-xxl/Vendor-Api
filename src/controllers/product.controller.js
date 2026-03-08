import { createProduct, getVendorProducts, bulkCreateProducts } from "../services/product.service.js";
import prisma from "../config/prisma.js";
import { redisClient } from "../config/redis.js";
import { success } from "zod";


export const create = async (req,res) => {

    try {
        const { name, description, price , stock } = req.body;

        const vendor = await prisma.vendor.findFirst({
            where: {
                ownerId: req.user.id,
            }
        })

        if(!vendor) {
            return res.status(403).json({
                error: "You do not own a Vendor account"
            });
        }
        
        const product = await createProduct(
            {name, description, price, stock}, vendor.id
        );

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({
            error: error.message,
        })
    }
}

export const bulkCreateProductsController = async (req,res) => {
    try {
        const {products} = req.body    
        if(!products || !Array.isArray(products)) {
            return res.status(400).json({
                error: "Products must be an array"
            })
        }
        
        const vendor = await prisma.vendor.findFirst({
            where: { ownerId: req.user.id}
        });

        if(!vendor) {
            return res.status(403).json({ error: "vendor not found"})
        }


        const result = await  bulkCreateProducts(products, vendor.id);

        return res.status(201).json({
        message: "products created successfuly",
        data: result,
        })

    } catch (error) {
       return res.status(500).json({
        error: error.message
       })
    }
}

export const getMyProducts = async (req,res) => {
    try {
        
        const vendor = await prisma.vendor.findFirst({
            where: {ownerId: req.user.id},
        });

        if(!vendor) {
            return res.status(403).json({
                error:"Vendor not found"
            })
        }

        const queryString = new URLSearchParams(req.query).toString()
        const cacheKey = `vendor: ${vendor.id}: products: ${queryString}`;

        const cached = await redisClient.get(cacheKey);
        if(cached) {
            return res.json({
                success: true,
                source: "cache",
                data: JSON.parse(cached)
            })
        }

     const products = await getVendorProducts(vendor.id, req.query)

       await redisClient.set(cacheKey, JSON.stringify(products), { EX: 60});
        res.json({
            success: true,
            source: "database",
            data:products
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        })
    }
}

