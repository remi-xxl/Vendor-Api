import express from "express";
import { createWebhook } from "../controllers/webhook.controller.js";

const router = express.Router();

router.post("/", createWebhook);

export default router;