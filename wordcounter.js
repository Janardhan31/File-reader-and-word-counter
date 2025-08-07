const { parentPort, workerData } = require('worker_threads');

// Count words and send result
const count = workerData.trim().split(/\s+/).filter(Boolean).length;
parentPort.postMessage(count);
