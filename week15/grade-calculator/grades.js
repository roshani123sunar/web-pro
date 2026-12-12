// Practice challenge: Student Grade Calculator CLI.
// Reads scores from JSON, calculates averages and letter grades,
// and writes the results to grades.json.
// Usage: node grades.js [input.json] [output.json]
const fs = require('fs');
const path = require('path');

const inputFile = path.resolve(process.argv[2] || path.join(__dirname, 'students.json'));
const outputFile = path.resolve(process.argv[3] || path.join(__dirname, 'grades.json'));

function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

function average(scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

function main() {
  let raw;
  try {
    raw = fs.readFileSync(inputFile, 'utf8');
  } catch (err) {
    console.error(`Cannot read ${inputFile}: ${err.message}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    console.error(`Invalid JSON in ${inputFile}: ${err.message}`);
    process.exit(1);
  }

  if (!Array.isArray(data.students)) {
    console.error('Input must look like { "students": [ { "name": "...", "scores": [..] } ] }');
    process.exit(1);
  }

  const results = data.students.map((s) => {
    const avg = Math.round(average(s.scores || []) * 100) / 100;
    return { name: s.name, scores: s.scores, average: avg, grade: letterGrade(avg) };
  });

  const classAverage = Math.round(average(results.map((r) => r.average)) * 100) / 100;
  const output = { classAverage, students: results };

  fs.writeFileSync(outputFile, JSON.stringify(output, null, 2), 'utf8');

  console.log('Name      Average  Grade');
  console.log('--------  -------  -----');
  for (const r of results) {
    console.log(`${r.name.padEnd(8)}  ${String(r.average).padStart(7)}  ${r.grade.padStart(5)}`);
  }
  console.log(`\nClass average: ${classAverage}`);
  console.log(`Results written to ${path.basename(outputFile)}`);
}

main();
