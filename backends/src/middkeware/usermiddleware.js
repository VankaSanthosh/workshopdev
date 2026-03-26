const jwt = require("jsonwebtoken");
const config = require("../config/jwt");

module.exports = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).send("Access Denied");

  try {
    const decoded = jwt.verify(token, config.secret);
    req.user = decoded;
    next();
  } catch {
    res.status(400).send("Invalid Token");
  }
};