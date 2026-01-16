const { validationResult } = require('express-validator');

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.param,
      message: err.msg
    }));
    return res.status(400).json({
      message: formattedErrors[0]?.message || 'Validation failed',
      errors: formattedErrors
    });
  }
  next();
};

module.exports = validateRequest;
