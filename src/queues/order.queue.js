import { Queue } from "bullmq";

export const orderQueue = new Queue("orderQueue", {
  connection: { host: "redis", port: 6379 }
});