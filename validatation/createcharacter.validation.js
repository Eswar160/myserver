const { validateMissField } = require("../utilites/missfields.utils");

const charvalidation = (req, res, next) => {
  const requiredFeilds = [
    "id",
    "Name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
    "deletedAt",
  ];

  const missingFeilds = validateMissField(requiredFeilds,req.body);

  if (missingFeilds) {
    res.status(400).json({
      messge: "missed fields",
      details: missingFeilds,
    });
    return;
  }
  next();
};

module.exports = { charvalidation };
