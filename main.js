const fs = require('fs');
const readline = require('readline');
const { Worker } = require('worker_threads');

// Track total words and workers
let totalWords = 0;
let activeWorkers = 0;
let lineNumber = 0;

// Read the file line by line
const rl = readline.createInterface({
  input: fs.createReadStream('hello.txt'),
  crlfDelay: Infinity
});

console.log('📁 Reading hello.txt...');

rl.on('line', (line) => {
  lineNumber++;
  activeWorkers++;

  const worker = new Worker('./wordCounter.js', { workerData: line });

  worker.on('message', (wordCount) => {
    totalWords += wordCount;
    console.log(`📄 Line ${lineNumber} processed: ${wordCount} words`);
    activeWorkers--;

    if (rl.closed && activeWorkers === 0) {
      console.log(`✅ Word counting complete. Total words: ${totalWords}`);
    }
  });

  worker.on('error', (err) => {
    console.error('❌ Worker error:', err);
    activeWorkers--;
  });
});

rl.on('close', () => {
  if (activeWorkers === 0) {
    console.log(`✅ Word counting complete. Total words: ${totalWords}`);
  }
});
