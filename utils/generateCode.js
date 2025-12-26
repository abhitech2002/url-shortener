const { nanoid } = require("nanoid");

const generateShortCode = () => {
  return nanoid(7); // 7 chars = billions of combinations
};

module.exports = generateShortCode;
