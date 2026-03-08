import prisma from "../config/prisma.js";
import { orderQueue } from "../queues/order.queue.js";
import { webHookQueue } from "../queues/webhook.queue.js";
import { placeOrder, getCustomerOrder, getVendorOrders, getAllOrders } from "../services/order.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createOrder = async (req,res) => {
 const { items, email }= req.body;

 if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: "Order must contain at least one item" });
  }

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }


 const order = await placeOrder(req.user.id,items)

 await orderQueue.add("process-order", {
  orderId: order.id,
 },{
    attempts: 3,
    backoff: {
        type: "exponential",
        delay: 5000
    }
 });

 await orderQueue.add("send-email", {
    orderId: order.id,
    email
 });

 await webHookQueue.add("order.created", {
    orderId: order.id,
    total: order.total
 });


 res.json ({
    success: true,
    order
 });
}


export const getMyOrder = asyncHandler( async (req,res) => {
    try {
        const orders = await getCustomerOrder(req.user.id);

        return orders;

    } catch (error) {
        res.status(500).json({error: error.message})
    }
});

export const getVendorOrderHistory = async (req,res) => {
    try {
        const vendor = await prisma.vendor.findFirst({
            where: {
                ownerId: req.user.id,
            }
        });

        if(!vendor) {
            return res.status(403).json({
                error: " Vendor not found"
            });
        }

        const orders = await getVendorOrders(vendor.id);

        res.json(orders)
    } catch (error) {
        res.status(500).json({ error: error.message})
    }
}

export const getallOrdersHistory = async (req,res) => {
    try {
         const orders = getAllOrders()
         res.json(orders)
    } catch (error) {
        res.status(500).json({ error: error.message})
    }
} ;