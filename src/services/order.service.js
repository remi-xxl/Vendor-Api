import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js';

export const placeOrder = async (customerId, items) => {

    return await prisma.$transaction( async (prisma) => {
        let total = 0;

        const orderItemsData = [];

        for (const item of items) {
          const product = await prisma.product.findUnique({
            where: {id: item.productId},
          });
          

          if(!product) {
            throw new AppError("Product not found", 404);
          }

          if(product.stock < item.quantity) {
            throw new AppError(`Insufficient stock for product ${product.name}`)
          }

          const itemTotal = product.price * item.quantity;

          total += itemTotal;

          //Reduce stock 
          await prisma.product.update({
            where: {id: product.id},
            data: {
                stock: product.stock - item.quantity,
            },
          });

          orderItemsData.push({
            productId: product.id,
            quantity: item.quantity,
            price: product.price,
          });
        }

        const order = await prisma.order.create({
            data: {
                customerId,
                total,
                items: {
                    create: orderItemsData
                },
                
            },include: {
                    items: true
                }
        });
        return order;

    })
}

export const getCustomerOrder = async (customerId) => {
    return await prisma.order.findMany({
        where: {customerId},
        include: {
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            name: true,
                            price: true
                        }
                    }
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    }
)
}

export const getVendorOrders = async (vendorId) => {
    return await prisma.order.findMany({
        where: {
            items: {
                some: {
                    product: {
                        vendorId
                    }
                }
            }

        },
        include: {
            items: {
                include: {
                    product: true,
                },
            },
            customer: {
                select: {
                    id: true,
                    email: true,
                },
            }
        },
        orderBy: {
            createdAt: "desc"
        }

    })
}

export const getAllOrders = async () => {
    return await prisma.order.findMany({
        include: {
            items: {
                product: true,
            },
            customer: true,
        },
        orderBy: {
            createdAt: "desc"
        }
    })
}