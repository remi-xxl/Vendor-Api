import express from 'express'
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';
import { getAll, create } from '../controllers/vendor.controller.js';

const router = express.Router();

/**
 *  @swagger
 *   /api/vendor/:
 *     post: 
 *       summary: Create vendor name
 *       tag: [vendor]
 *       security:
 *         - bearerAuth: []
 *       responses:
 *         201:
 *             description: Vendors  create their name
 */
router.post("/", authenticate, authorizeRoles("VENDOR"), create )

/**
 * @swagger
 * /api/vendor/:
 *   get:
 *     summary: Get logged-in Admin orders
 *     tags: [Vendor]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Get all Vendors registered
 *       401:
 *         description: Unauthorized
 */
router.get("/", authenticate, authorizeRoles("ADMIN"), getAll);

export default router;