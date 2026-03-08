import { createClient} from "redis";

export const redisClient = createClient({
    url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
    console.error("Redis Error:" ,err)
});

export const invalidateVendorCache = async(vendorId) => {
    const keys= await redisClient.keys(`vendor:${vendorId}: products: *`)

    if(keys.length > 0) {
        await redisClient.del(keys);
        console.log(`Cleared ${keys.length} cache entriess for vendor ${vendorId}`)
    }
}
await redisClient.connect();