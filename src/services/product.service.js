import prisma from "../config/prisma.js";

export const createProduct = async (data, vendorId) => {
  return await prisma.product.create({
    data: {
      ...data,
      vendorId,
    },
  });
};

export const bulkCreateProducts = async (products, vendorId) => {
    return await prisma.product.createMany({
        data: products.map((p) => ({
            ...p,
            vendorId,
        })),
    });
};



export const getVendorProducts = async (vendorId, query) => {
  const { page = 1, limit = 10, search, minPrice, maxPrice } = query;

  const skip = (page - 1) * limit;

  return await prisma.product.findMany({
    where: {
      vendorId,
      name: search ? { contains: search, mode: "insensitive" } : undefined,
      price: {
        gte: minPrice ? parseFloat(minPrice) : undefined,
        lte: maxPrice ? parseFloat(maxPrice) : undefined,
      },
    },
    skip: Number(skip),
    take: Number(limit),
    orderBy: {
        createdAt: "desc"
    }
  });
};
