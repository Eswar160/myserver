const { filepath } = require("./constants/filepath");
const { reading } = require("./utilites/read");

const characters = reading(filepath)

module.exports = { characters}