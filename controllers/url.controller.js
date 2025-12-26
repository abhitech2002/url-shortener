const Url = require("../models/url.model");
const generateShortCode = require("../utils/generateCode");
const redis = require("../config/redis")

const CACHE_TTL = 60 * 60 * 24;

// CREATE SHORT URL
exports.shortenUrl = async (req, res) => {
    const { url } = req.body

    if (!url) {
        return res.status(400).json({
            message: "URL is required"
        })
    }

    const originalUrlKey = `ou:${url}`;

    const cacheShortCode = await redis.get(originalUrlKey)

    if (cacheShortCode) {
        return res.status(200).json({
            shortUrl: `${req.protocol}://${req.get("host")}/${cacheShortCode}`,
            message: "Returned from Redis Cache",
        })
    }


    const existingUrl = await Url.findOne({ originalUrl: url });

    if (existingUrl) {
        return res.status(200).json({
            shortUrl: `${req.protocol}://${req.get("host")}/${existingUrl.shortCode}`,
            message: "Existing short URL returned"
        });
    }

    const shortCode = generateShortCode()

    try {
        await Url.create({ originalUrl: url, shortCode });
        await redis.set(shortCode, url, "EX", CACHE_TTL);
        return res.status(201).json({
            shortUrl: `${req.protocol}://${req.get("host")}/${shortCode}`,
            message: "New Short URL created..."
        });
    } catch (error) {
        if (error.code === 11000) {
            const existing = await Url.findOne({ originalUrl: url });
            return res.status(200).json({
                shortUrl: `${req.protocol}://${req.get("host")}/${existing.shortCode}`,
                message: "Duplicate handled safely"
            });
        }
        throw error;
    }
}

// REDIRECT
exports.redirectUrl = async (req, res) => {
    const { code } = req.params;

    const cacheKey = `sc:${code}`;

    const cachedUrl = await redis.get(code)

    if (cachedUrl) {
        return res.redirect(cachedUrl)
    }

    const urlData = await Url.findOne({ shortCode: code });

    if (!urlData) {
        return res.status(404).json({ message: "URL not found" });
    }

    urlData.clicks++;
    await urlData.save();

    await redis.set(cacheKey, urlData.originalUrl, "EX", CACHE_TTL)

    res.redirect(urlData.originalUrl);
};