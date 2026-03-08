import express from 'express';
import { createOrder, getMyOrder,getVendorOrderHistory ,getallOrdersHistory } from '../controllers/order.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/orders/:
 *   post:
 *     summary: Create logged-in customer orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: create new order
 *       401:
 *         description: Unauthorized
 */
router.post("/", authenticate, authorizeRoles("CUSTOMER"), createOrder);

/**
 * @swagger
 * /api/orders/my-orders:
 *   get:
 *     summary: Get logged-in customer orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of orders
 *       401:
 *         description: Unauthorized
 */
router.get("/my-orders", authenticate, authorizeRoles("CUSTOMER"), getMyOrder);

/**
 * @swagger
 * /api/orders/vendor-orders:
 *   get:
 *     summary: Get logged-in Vendor orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Vendors orders
 *       401:
 *         description: Unauthorized
 */
router.get("/vendor-orders", authenticate, authorizeRoles("VENDOR"), getVendorOrderHistory);

/**
 * @swagger
 * /api/orders/:
 *   get:
 *     summary: Get logged-in Admin orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Get Vendors orders History
 *       401:
 *         description: Unauthorized
 */
router.get("/", authenticate, authorizeRoles("ADMIN",  getallOrdersHistory))


export default router;