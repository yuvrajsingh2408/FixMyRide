const { getClient, getIsConnected } = require('./redis');

let QueueClass = null;
let WorkerClass = null;
let bullmqActive = false;

try {
  const bullmq = require('bullmq');
  QueueClass = bullmq.Queue;
  WorkerClass = bullmq.Worker;
  // Activate only if Redis is connected and we are not in testing/mock mode
  if (getIsConnected()) {
    bullmqActive = true;
  }
} catch (err) {
  console.warn('BullMQ dependency not installed or loading failed. Defaulting to in-memory job runner.');
}

// In-memory mock queue manager fallback
const activeMockQueues = {};
class MockQueue {
  constructor(name) {
    this.name = name;
    console.log(`[MockQueue] Initialized: ${name}`);
  }

  async add(jobName, data, options = {}) {
    const job = {
      id: `job_${Math.random().toString(36).substr(2, 9)}`,
      name: jobName,
      data,
      attemptsMade: 1,
      timestamp: Date.now()
    };
    
    console.log(`[MockQueue: ${this.name}] Added job: ${jobName} (${job.id})`);
    
    // Simulate background worker execution asynchronously
    setTimeout(async () => {
      const handler = activeMockQueues[this.name];
      if (handler) {
        try {
          console.log(`[MockWorker: ${this.name}] Executing job: ${jobName}`);
          await handler(job);
          console.log(`[MockWorker: ${this.name}] Job succeeded: ${jobName}`);
        } catch (error) {
          console.error(`[MockWorker: ${this.name}] Job failed: ${jobName}`, error);
        }
      }
    }, 100);

    return job;
  }
}

class MockWorker {
  constructor(queueName, processor, options = {}) {
    activeMockQueues[queueName] = processor;
    console.log(`[MockWorker] Registered processor for queue: ${queueName}`);
  }
}

const getQueue = (name) => {
  if (bullmqActive && QueueClass) {
    const redis = getClient();
    return new QueueClass(name, {
      connection: redis
    });
  }
  return new MockQueue(name);
};

const createWorker = (queueName, processor, options = {}) => {
  if (bullmqActive && WorkerClass) {
    const redis = getClient();
    return new WorkerClass(queueName, processor, {
      connection: redis,
      ...options
    });
  }
  return new MockWorker(queueName, processor, options);
};

module.exports = {
  getQueue,
  createWorker,
  isBullMQActive: () => bullmqActive
};
