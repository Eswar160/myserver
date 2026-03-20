const validateMissField = (x, y) => {
  missingFeilds = [];

  x.map((eachitem) => {
    if (!y[eachitem]) {
      missingFeilds.push(eachitem);
    }
  });
  if (missingFeilds.length > 0) {
    return missingFeilds;
  }
};

module.exports = { validateMissField };
