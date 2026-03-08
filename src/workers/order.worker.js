import { Worker} from "bullmq";

 const worker = new Worker(
    "orderQueue",
    async (job) => {
   if (job.name === "process-order") {

      console.log("Processing order:", job.data);

  
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Order processed");
    }

    if (job.name === "send-email") {

      console.log("Sending email to:", job.data.email);

      
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Email sent");
    }

  },
    {
        connection: {
            host: "redis",
            port: 6379
        }
    },
    
);


        const shutdown = async () => {
            console.log("Shutting down order worker...");
            await worker.close();
            process.exit(0)
        };
        process.on("SIGTERM", shutdown);
        process.on("SIGINT", shutdown);

worker.on("completed", (job) => console.log(`Job ${job.id} completed`));
worker.on("failed", (job, err) => console.log( ` Job ${job.id} failed:`, err ))

export default worker;