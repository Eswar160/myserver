const { characters } = require("../char");
const { filepath } = require("../constants/filepath");
const { serviceChar } = require("../services/char.service");
const { writing } = require("../utilites/read");

const charController = (req, res) => {
  const charRes = serviceChar();
  const payload = req.body;

  charRes.items.push(payload);

  writing(filepath, charRes);

  res.status(200).json({
    details: characters,
  });
};

module.exports = { charController };
