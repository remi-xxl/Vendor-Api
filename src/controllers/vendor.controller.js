import { getAllVendors,createVendor } from "../services/vendor.service.js";


export const create = async (req,res) => {
    try {
        const { name } = req.body;

        const vendor = await createVendor(name,req.user.id)

        res.status(400).json({
            message: "Vendor created successfully",
            vendor,
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
}

export const getAll = async (req,res) => {
    try {
       const vendors = await getAllVendors();

       res.json(vendors);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
}