const { v4: uuidv4 } = require('uuid');
const { AsyncLocalStorage } = require('async_hooks');

const correlationContext = new AsyncLocalStorage();

const correlationIdMiddleware = (req, res, next) => {
  const requestId = uuidv4();
  const correlationId = req.headers['x-correlation-id'] || req.headers['x-request-id'] || uuidv4();

  // Set response headers for client tracking
  res.setHeader('x-request-id', requestId);
  res.setHeader('x-correlation-id', correlationId);

  // Attach to request object
  req.requestId = requestId;
  req.correlationId = correlationId;

  const store = { requestId, correlationId };

  correlationContext.run(store, () => {
    next();
  });
};

const getCorrelationContext = () => {
  return correlationContext.getStore() || {};
};

module.exports = {
  correlationIdMiddleware,
  getCorrelationContext
};
