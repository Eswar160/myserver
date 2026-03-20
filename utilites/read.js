const fs = require("fs");

const reading = (filepath) => {
  try {
    const readThefile = fs.readFileSync(filepath);
    const prasejson = JSON.parse(readThefile);
    return prasejson;
  } catch (error) {
    console.log("error", error);
  }
};

const writing = (filepath, data) => {
  try {
    fs.writeFileSync(filepath, JSON.stringify(data));
    return true;
  } catch (error) {
    console.log("error", error);
    return false;
  }
};

module.exports = { reading, writing };
