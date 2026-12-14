import redisClient from "../../redis.js";

// Function to delete all cache associated with a user
export async function deleteAllUserCache() {
  await redisClient.flushAll();
}
