import { registerUser, loginUser } from "../services/auth.service.js";
import { logger } from "../config/logger.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from  'jsonwebtoken'
import prisma from '../config/prisma.js'
import { redisClient } from "../config/redis.js";


export const register = async (req,res) => {
    try {
        const { email, password, role} = req.body;
        
        const user = await registerUser(email,password,role);

        res.status(201).json({
            message: "User created successful",
            user,
        })
    logger.info(`New User registered: ${user.email}`)

    } catch (error) {
        res.status(400).json({
            error: error.message,
        });
    };
}

export const login = async (req,res) => {
    try {
        const {email, password} = req.body;
        const { accessToken, refreshToken } = await loginUser(email, password);

        logger.info(`${email} just logged`)

        res.cookie("refreshToken", refreshToken , {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.json({
            success: true,
            message: "Login successful",
            accessToken
        })
    } catch (error) {
        res.status(401).json({ error: error.messgae})
    }
}


export const refreshToken = asyncHandler(async (req,res) => {
    const { refreshToken} = req.cookie.refreshToken;

    if(!refreshToken){
        return res.status(401).json({
            success: false,
            message: "Refresh token is required"
        })
    }


    const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET
    );

    const storedToken = await redisClient.get(`refresh: ${decoded.id}`);

    if(!storedToken || storedToken !== refreshToken) {
        return res.status(403).json({
            success: false,
            message: "Invalid refresh token"
        });
    }

   
    const accessToken = jwt.sign(
        {id: user.id, role: user.role},
        process.env.JWT_SECRET,
        { expiresIn: "15m"}
    )

 res.json({
    success: true,
    accessToken,
 });

})

export const logoutUser = asyncHandler(async(req,res) => {
    const refreshToken = req.cookie.refreshToken;

    if(refreshToken) {
        const decode = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        await redisClient.del( `refresh: ${decode.id}`);
    }

    res.clearCookie("refreshToken");

    res.json({
        success: true,
        message: "Logged out successfully"
    });
})