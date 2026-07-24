const { errorLogger } = require('../utils/logger');
const { errorResponse } = require('../utils/apiResponse');

const errorHandler = (err, req, res, next) => {
  // Extract correlation context if available
  const correlationId = req.correlationId || '';
  
  errorLogger.error(err.stack || err, {
    message: err.message,
    statusCode: err.statusCode || 500,
    url: req.originalUrl,
    method: req.method
  });

  if (err.name === 'CastError') {
    return errorResponse(res, `Invalid format for field: ${err.path}`, [err.message], 400);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return errorResponse(res, `Duplicate field value entered: ${field}`, [`The value for ${field} is already in use.`], 400);
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => ({
      field: val.path,
      message: val.message
    }));
    return errorResponse(res, 'Validation error.', errors, 400);
  }

  const responsePayload = {
    message: err.message || 'An unexpected error occurred on the server.',
    correlationId
  };

  return res.status(err.statusCode || 500).json({
    success: false,
    message: responsePayload.message,
    errors: process.env.NODE_ENV === 'development' ? [err.stack] : [],
    correlationId
  });
};

module.exports = errorHandler;
