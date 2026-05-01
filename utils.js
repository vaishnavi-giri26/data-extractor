function processFields(fields) {
  let review_required = false;

  for (let key in fields) {
    const confidence = fields[key]?.confidence || 0;

    if (confidence < 0.75) {
      fields[key].needs_review = true;
      review_required = true;
    } else {
      fields[key].needs_review = false;
    }
  }

  return {
    review_required,
    fields
  };
}

module.exports = { processFields };