import prisma from '../config/prisma.js'
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { generateTokens } from '../utils/generateTokens.js';
import { success } from 'zod';
import { redisClient } from '../config/redis.js';



export const registerUser = async (email,password, role) => {
 const existingUser = await prisma.user.findUnique({
    where: {email},
 });

 if(existingUser) {
    throw new Error("User already exist")
 }

 const hashedPassword =  await bcrypt.hash(password,10);

 const user = await prisma.user.create({
    data: {
        email,
        password:hashedPassword,
        role,
    }
 });
 return user;
}

export const loginUser = async (email,password) => {
 const user = await prisma.user.findUnique({
    where: {email}
 });
 if(!user) {
    throw new Error('Invalid Credentials');
 }

 const isMatch = await bcrypt.compare(password, user.password);

if(!isMatch) {
    throw new Error("invalid Credentials")
}
const { refreshToken , accessToken} = generateTokens(user);

await redisClient.set(
    `refresh: ${user.id}`,
    refreshToken,
    { EX: 60 * 60 * 24 * 7 }
);


return {success: true,
     accessToken,
     refreshToken,
     userId: user.id
    
    }
}