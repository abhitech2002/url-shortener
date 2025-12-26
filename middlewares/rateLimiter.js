const redis = require("../config/redis")

const RATE_LIMIT = 10;
const WINDOW_SIZE = 60;

module.exports = async function rateLimiter(req, res, next) {
    try {
        const ip = req.ip;
        const key = `rate:${ip}`;

        const currentCount = await redis.incr(key)

        if(currentCount === 1) {
            await redis.expire(key, WINDOW_SIZE)
        }

        if(currentCount > RATE_LIMIT) {
            return res.status(429).json({
                message: "Too many request. Please try again later..."
            })
        }

        next()
    } catch (error) {
        next()
    }
}