const express = require("express");
const router = express.Router();
const rateLimiter = require("../middlewares/rateLimiter");
const {
  shortenUrl,
  redirectUrl
} = require("../controllers/url.controller");

router.post("/shorten", rateLimiter, shortenUrl);
router.get("/:code", redirectUrl);

module.exports = router;