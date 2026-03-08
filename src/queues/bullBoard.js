import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";
import { orderQueue } from "./order.queue.js";


const serverAdapter = new ExpressAdapter();

serverAdapter.setBasePath("/admin/queues");

const { addQueue } = createBullBoard({
    queues: [new BullMQAdapter(orderQueue)],
    serverAdapter
});

export { serverAdapter, addQueue}