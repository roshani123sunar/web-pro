// Exercise 1: compare blocking (readFileSync) and non-blocking (readFile) reads.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'notes.txt');

console.log('1. Start');

// Blocking: nothing else runs until the file is read.
const syncData = fs.readFileSync(file, 'utf8');
console.log('2. readFileSync finished (blocking):', syncData.split('\n')[0]);

// Non-blocking: the callback runs LATER, after the current code finishes.
fs.readFile(file, 'utf8', (err, data) => {
  if (err) return console.error('readFile failed:', err.message);
  console.log('4. readFile callback ran (non-blocking):', data.split('\n')[0]);
});

console.log('3. End of script (printed BEFORE the readFile callback)');
