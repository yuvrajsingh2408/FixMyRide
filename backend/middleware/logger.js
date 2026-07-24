const morgan = require('morgan');
const { accessLogger } = require('../utils/logger');

/**
 * Morgan middleware piping request logging straight to Winston accessLogger
 */
const loggerMiddleware = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  {
    stream: {
      write: (message) => accessLogger.info(message.trim())
    }
  }
);

module.exports = loggerMiddleware;
