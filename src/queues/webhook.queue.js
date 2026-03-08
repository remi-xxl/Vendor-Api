import { Queue } from "bullmq";

export const webHookQueue = new Queue("webHookQueue", {
    connection: {
        host:"redis",
        port: 6379
    }
})