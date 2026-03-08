import express from "express";
import { create, getMyProducts, bulkCreateProductsController } from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { bulkCreateProductSchema, createProductSchema } from "../validations/product.schema.js";
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';



const router = express.Router();

/**
 * @swagger
 *  /api/products:
 *   post:
 *     summary: Upload a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Product uploaded successfully
 */
router.post("/", authenticate, authorizeRoles("VENDOR"),validate(createProductSchema) , create);

/**
 *  @swagger
 *   /api/products/bulk:
 *    post:
 *      summary: Bulk upload products
 *      tags: [Products]
 *      security: 
 *        - bearerAuth: []
 *      responses:
 *        200:
 *           description: Products uploaded successfully 
 */
router.post("/bulk", authenticate, authorizeRoles("VENDOR"),  validate(bulkCreateProductSchema),bulkCreateProductsController)


/**
 *  @swagger
 *   /api/products/my-products:
 *     get: 
 *       summary: Vendor gets all uploaded products
 *       tag: [Products]
 *       security:
 *         - bearerAuth: []
 *       responses:
 *         200:
 *             description: Vendors gets their uploaded products
 */
router.get("/my-products", authenticate, authorizeRoles("VENDOR"), getMyProducts);

export default router;