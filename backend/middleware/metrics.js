/**
 * Core Prometheus metrics logger middleware
 */
const requestCounter = {};
const responseTimeSummary = {};

const metricsMiddleware = (req, res, next) => {
  const start = process.hrtime();

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const durationMs = (diff[0] * 1e3 + diff[1] * 1e-6);

    const path = req.baseUrl + req.path;
    const status = res.statusCode;

    const metricKey = `http_requests_total{method="${req.method}",path="${path}",status="${status}"}`;
    requestCounter[metricKey] = (requestCounter[metricKey] || 0) + 1;

    const latencyKey = `http_request_duration_ms{method="${req.method}",path="${path}"}`;
    responseTimeSummary[latencyKey] = durationMs;
  });

  next();
};

/**
 * Endpoint to serve scraped metrics
 */
const getPrometheusMetrics = (req, res) => {
  let output = '# HELP http_requests_total Total number of HTTP requests processed.\n';
  output += '# TYPE http_requests_total counter\n';
  for (const [key, val] of Object.entries(requestCounter)) {
    output += `${key} ${val}\n`;
  }

  output += '\n# HELP http_request_duration_ms Latency of HTTP requests in milliseconds.\n';
  output += '# TYPE http_request_duration_ms gauge\n';
  for (const [key, val] of Object.entries(responseTimeSummary)) {
    output += `${key} ${val.toFixed(2)}\n`;
  }

  const memory = process.memoryUsage();
  output += '\n# HELP process_memory_bytes Memory usage of the Node process in bytes.\n';
  output += '# TYPE process_memory_bytes gauge\n';
  output += `process_memory_bytes{type="heapTotal"} ${memory.heapTotal}\n`;
  output += `process_memory_bytes{type="heapUsed"} ${memory.heapUsed}\n`;
  output += `process_memory_bytes{type="rss"} ${memory.rss}\n`;

  const cpu = process.cpuUsage();
  output += '\n# HELP process_cpu_seconds_total Total user CPU time.\n';
  output += '# TYPE process_cpu_seconds_total counter\n';
  output += `process_cpu_seconds_total ${((cpu.user + cpu.system) / 1000000).toFixed(4)}\n`;

  res.set('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');
  res.send(output);
};

module.exports = {
  metricsMiddleware,
  getPrometheusMetrics
};
