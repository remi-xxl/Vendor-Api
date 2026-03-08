import prisma from '../config/prisma.js';

export const createVendor = async (name,ownerId) => {
    const vendor = await prisma.vendor.create({
        data: {
            name,
            ownerId,
        }
    })

    return vendor;
}


export const getAllVendors = async () => {
    return await prisma.vendor.findMany({
        include: {
            owner: true
        }
    });
} 