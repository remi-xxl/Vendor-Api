import { Worker } from "bullmq";
import prisma from "../config/prisma";
import axios from "axios"


const worker = new Worker(
    "webhookQueue",
    async(job) => {
        const webhooks = await prisma.webHook.findMany({
            where: { event: job.name}
        });

        await Prommise.allSettled( webhooks.map((webhook) => {
            axios.post(webhook.url, {
                event:job.name,
                data: job.data
            },
        {
            timeout: 5000
        })
        }))
    },

    { connection: { host:"redis", port: 6379}}
);

const shutdown = async () => {
  console.log("Shutting down webhook worker...");
  await worker.close();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

worker.on("completed", (job) => console.log(`Webhook job ${job.id} done`))
worker.on("failed", (job,err) => console.log(`Webhook ${job.id} failed:`, err.message))


export default worker;