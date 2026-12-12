// Exercise 3: print each regular file in a folder and its size.
// Usage: node list-files.js [folder]   (defaults to the current folder)
const fs = require('fs/promises');
const path = require('path');

async function report(dir) {
  const entries = await fs.readdir(dir);
  let total = 0;

  for (const name of entries) {
    const info = await fs.stat(path.join(dir, name));
    if (info.isFile()) {            // skip folders and other non-files
      console.log(`${name}  ${info.size} bytes`);
      total += info.size;
    }
  }
  console.log(`Total: ${total} bytes`);
}

const dir = process.argv[2] || process.cwd();

report(dir).catch((err) => {
  console.error('Could not read folder:', err.message);
  process.exit(1);
});
