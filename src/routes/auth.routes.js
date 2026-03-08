import express from 'express';
import { validate } from '../middlewares/validate.middleware.js';
import { registerSchema, loginSchema } from '../validations/auth.schema.js';
import { register, login, refreshToken, logoutUser } from '../controllers/auth.controller.js';
import rateLimit from 'express-rate-limit';

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: " Too many attempts. Try again later"
    }
});

const router = express.Router();

/**
 *  @swagger
 *    /api/auth/register:
 *     post:
 *        summary: register new user
 *        tags: [auth]
 *        response: 
 *          201:
 *             description: Register new User
 */

router.post("/register",validate(registerSchema),register);

/**
 *  @swagger
 *   /api/auth/login:
 *     post: 
 *      summary: login user
 *      tags: [auth]
 *      response: 
 *        200:
 *          description:Login User
 */

router.post("/login", authLimiter ,validate(loginSchema) ,login);

/**
 *  @swagger
 *   /api/auth/refresh-token:
 *     post: 
 *      summary: refresh token
 *      tags: [auth]
 *      response: 
 *        200:
 *          description:refresh token
 */

router.post("/refresh-token", refreshToken)

router.post("/logout" , logoutUser)

export default router;