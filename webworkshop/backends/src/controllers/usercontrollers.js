const service = require("../services/user.service");

exports.register = async (req, res) => {
  const user = await service.register(req.body);
  res.json(user);
};

exports.login = async (req, res) => {
  const token = await service.login(req.body);
  res.json({ token });
};