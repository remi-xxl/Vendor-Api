import prisma from "../config/prisma";

export const createWebhook = async ( req,res) => {
    const { url , event } = req.body;

    const webhook = await prisma.webHook.create({
        data: {
            url, 
            event,
            secret:"random-secret"
        }
    });

    res.status(201).json(webhook)
};