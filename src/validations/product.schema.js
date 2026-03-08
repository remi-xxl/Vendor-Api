import { z} from 'zod';

export const createProductSchema = z.object({
    body: z.object({
        name:z.string().min(2),
        description: z.string().min(5),
        price:z.number().positive(),
        stock: z.number().int().nonnegative()
    }),
});

export const bulkCreateProductSchema =  z.object({
    body: z.object({
        products: z.array(
            z.object({
                name: z.string().min(2),
                description: z.string().min(5),
                price: z.number().positive(),
                stock: z.number().int().nonnegative(),
            })
        ).min(1)
    })
})