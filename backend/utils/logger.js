const winston = require('winston');
const path = require('path');
const { getCorrelationContext } = require('../middleware/correlationId');

const logsDir = path.join(__dirname, '../logs');

// Winston format to inject Request ID and Correlation ID dynamically
const injectCorrelationId = winston.format((info) => {
  const context = getCorrelationContext();
  if (context.requestId) info.requestId = context.requestId;
  if (context.correlationId) info.correlationId = context.correlationId;
  return info;
});

const format = winston.format.combine(
  injectCorrelationId(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.json()
);

const createWinstonLogger = (filename, level = 'info') => {
  const transports = [
    new winston.transports.File({ filename: path.join(logsDir, filename), level })
  ];

  if (process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test') {
    transports.push(new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message, correlationId, ...meta }) => {
          const cid = correlationId ? ` [CID:${correlationId}]` : '';
          const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
          return `[${timestamp}] ${level}:${cid} ${message}${metaStr}`;
        })
      )
    }));
  }

  return winston.createLogger({
    level,
    format,
    transports
  });
};

const logger = createWinstonLogger('app.log', 'info');
const errorLogger = createWinstonLogger('errors.log', 'error');
const accessLogger = createWinstonLogger('access.log', 'info');
const paymentLogger = createWinstonLogger('payments.log', 'info');
const securityLogger = createWinstonLogger('security.log', 'warn');
const aiLogger = createWinstonLogger('ai.log', 'info');
const socketLogger = createWinstonLogger('sockets.log', 'info');

module.exports = {
  logger,
  errorLogger,
  accessLogger,
  paymentLogger,
  securityLogger,
  aiLogger,
  socketLogger
};
