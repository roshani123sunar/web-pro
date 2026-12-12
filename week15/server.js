// Week 15: Node.js tasks in ONE project.
//   npm start  ->  http://localhost:3000/tasks  shows every task, its code and its output.
//
// Lab routes (core http module only):
//   GET /       -> "Welcome"
//   GET /time   -> { "time": "..." }
//   GET /data   -> contents of data.json (bonus, read with fs)
//   GET /tasks  -> one page with ALL tasks (extra route for checking the work)
//   anything else -> 404 Not Found
require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, 'data.json');
const T = (p) => path.join(ROOT, p);

// Helper: set the status ONCE per response, then end it.
function send(res, status, contentType, body) {
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(body);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function readFile(file) {
  try { return fs.readFileSync(file, 'utf8'); }
  catch (e) { return '(could not read ' + path.basename(file) + ')'; }
}

// Run one of the scripts with node and capture what it prints.
function runScript(file, args) {
  return new Promise((resolve) => {
    execFile(process.execPath, [file].concat(args || []),
      { cwd: path.dirname(file), timeout: 5000 },
      (err, stdout, stderr) => resolve(((stdout || '') + (stderr || '')).trim() || (err ? err.message : '(no output)')));
  });
}

const tasks = [
  { id: 'ex1', tag: 'Exercise 1', title: 'Compare file reading methods',
    note: 'readFileSync blocks; readFile runs its callback later, so line 4 prints last.',
    files: ['exercises/file-reading/compare.js'], run: 'exercises/file-reading/compare.js' },
  { id: 'ex2', tag: 'Exercise 2', title: 'Create and import a CommonJS module',
    note: 'math-utils.js exports add, multiply and subtract; module-demo.js imports them with require().',
    files: ['exercises/commonjs/math-utils.js', 'exercises/commonjs/module-demo.js'], run: 'exercises/commonjs/module-demo.js' },
  { id: 'ex3', tag: 'Exercise 3', title: 'Directory file report',
    note: 'fs/promises, path.join() and fs.stat() print each regular file and its size (here: the file-reading folder).',
    files: ['exercises/list-files/list-files.js'], run: 'exercises/list-files/list-files.js', args: [T('exercises/file-reading')] },
  { id: 'ex4', tag: 'Exercise 4', title: 'Configure a .gitignore file',
    note: 'Ignore node_modules/, .env and .DS_Store. Keep .env.example, server.js and package-lock.json.',
    files: ['exercises/gitignore/.gitignore', 'exercises/gitignore/ANSWER.md'], run: null },
  { id: 'challenge', tag: 'Practice challenge', title: 'Student Grade Calculator CLI',
    note: 'Reads students.json, calculates averages and letter grades, and writes grades.json.',
    files: ['grade-calculator/grades.js', 'grade-calculator/students.json'], run: 'grade-calculator/grades.js' },
];

function taskCard(t, out) {
  const code = t.files.map((f) =>
    '<details><summary>' + esc(f) + '</summary><pre>' + esc(readFile(T(f))) + '</pre></details>').join('');
  const output = out === null ? '' : '<div class="label">Output</div><pre class="out">' + esc(out) + '</pre>';
  return '<article class="card" id="' + t.id + '"><div class="eyebrow">' + esc(t.tag) + '</div><h3>' + esc(t.title) +
    '</h3><p>' + esc(t.note) + '</p>' + code + output + '</article>';
}

async function tasksPage() {
  const cards = [];
  for (const t of tasks) {
    const out = t.run ? await runScript(T(t.run), t.args) : null;
    cards.push(taskCard(t, out));
  }
  const routes = ['/', '/time', '/data', '/nope'];
  const routeRows = routes.map((r, i) =>
    '<div class="route"><code>GET ' + r + '</code><span class="st" id="st-' + i + '">...</span><pre id="body-' + i + '"></pre></div>').join('');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Week 15 | Node.js tasks</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700&display=swap">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Quicksand,Arial,sans-serif;color:#23465d;line-height:1.7;background:#eef6fc radial-gradient(#cfe3f3 1.5px,transparent 1.5px) 0 0/22px 22px}
.container{width:90%;max-width:1080px;margin:auto}
header{background:#fff;border-bottom:1px solid #e4eef4;position:sticky;top:0;z-index:5}
header .container{min-height:70px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.logo{color:#315d78;font-size:21px;font-weight:700}
nav a{color:#506575;font-size:14px;font-weight:700;text-decoration:none;margin-left:16px}
nav a:hover{color:#2876a6}
section{padding:48px 0}
.sh{text-align:center;margin-bottom:28px}
.sh h1,.sh h2{color:#294f68;font-size:34px;line-height:1.2}
.sh p{color:#647786;max-width:700px;margin:9px auto 0}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
.card{background:#fff;border:1px solid #e4eef4;border-radius:18px;padding:23px;display:flex;flex-direction:column;min-width:0}
.card h3{color:#315d78;margin-bottom:7px}
.card p{color:#647786;font-size:14px;margin-bottom:10px}
.eyebrow{color:#4c88ad;font-weight:700;letter-spacing:2px;text-transform:uppercase;font-size:13px}
.label{font-size:12px;font-weight:700;color:#4c88ad;text-transform:uppercase;letter-spacing:1px;margin-top:10px}
pre{background:#eef6fc;border:1px dashed #315d78;border-radius:10px;padding:10px;font:13px ui-monospace,Consolas,monospace;overflow-x:auto;white-space:pre-wrap;margin-top:6px}
pre.out{background:#23465d;color:#e6f2fb;border-style:solid}
details{margin-top:6px}summary{cursor:pointer;font-weight:700;color:#2876a6;font-size:14px}
.route{background:#fff;border:1px solid #e4eef4;border-radius:14px;padding:12px 16px;margin-bottom:10px}
.route code{font-weight:700;color:#315d78}.st{float:right;font-weight:700;color:#2876a6;font-size:14px}
.pill{display:inline-block;font-size:12px;font-weight:700;padding:1px 10px;color:#42677f;background:#fff;border:1px solid #c8dfed;border-radius:20px;margin:10px 6px 0 0}
.todo{list-style:none;max-width:700px;margin:0 auto}.todo li{background:#fff;border:1px solid #e4eef4;border-radius:14px;padding:8px 16px;margin-bottom:8px}
footer{background:#fff;padding:20px;text-align:center;color:#718391;font-size:14px}
</style></head><body>
<header><div class="container"><div class="logo">Roshani's Week 15</div>
<nav><a href="#lab">Lab</a><a href="#ex1">Exercises</a><a href="#challenge">Challenge</a><a href="#personal">Personal page</a></nav></div></header>

<section><div class="container"><div class="sh"><h1>Node.js tasks</h1>
<p>Every task in one place: the lab server, practice exercises 1-4, the grade calculator and the personal page. Each card shows the code and the real output.</p></div>
<ul class="todo"><li>1. Node.js Server (lab)</li><li>2. Practice Exercises 1-4</li><li>3. Practice Challenge: Student Grade Calculator</li><li>4. Personal page with Node.js elements</li></ul></div></section>

<section id="lab"><div class="container"><div class="sh"><h2>Lab: Node.js server</h2>
<p>Live responses from this server, fetched by the page just now.</p></div>
${routeRows}
<details><summary>server.js</summary><pre>${esc(readFile(T('server.js')))}</pre></details>
</div></section>

<section><div class="container"><div class="sh"><h2>Practice exercises and challenge</h2></div>
<div class="grid">${cards.join('')}</div></div></section>

<section id="personal"><div class="container"><div class="sh"><h2>Personal page: Node.js work</h2>
<p>This section is added to my React portfolio as the Node.js page (personal-page/NodeWork.jsx).</p></div>
<div class="grid">
<article class="card"><div class="eyebrow">Lab</div><h3>Simple Node.js Server</h3><p>An HTTP server built with the core http module: GET /, GET /time, GET /data and a 404. The port comes from .env via dotenv.</p><span><i class="pill">Node.js</i><i class="pill">http</i><i class="pill">fs</i><i class="pill">dotenv</i></span></article>
<article class="card"><div class="eyebrow">Challenge</div><h3>Student Grade Calculator CLI</h3><p>Reads scores from JSON, calculates averages and letter grades, and writes grades.json.</p><span><i class="pill">Node.js</i><i class="pill">fs</i><i class="pill">path</i><i class="pill">JSON</i></span></article>
<article class="card"><div class="eyebrow">Exercises</div><h3>Practice Exercises</h3><p>Blocking vs non-blocking reads, a CommonJS module, a directory file report and a .gitignore.</p><span><i class="pill">readFileSync</i><i class="pill">require()</i><i class="pill">fs/promises</i></span></article>
</div></div></section>

<footer>Roshani Sunar · Week 15 · Web Programming</footer>
<script>
var routes = ['/', '/time', '/data', '/nope'];
routes.forEach(function (r, i) {
  fetch(r).then(function (res) {
    return res.text().then(function (text) {
      document.getElementById('st-' + i).textContent = res.status + ' ' + res.statusText;
      document.getElementById('body-' + i).textContent = text;
    });
  });
});
</script>
</body></html>`;
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && pathname === '/') {
    send(res, 200, 'text/plain; charset=utf-8', 'Welcome');

  } else if (req.method === 'GET' && pathname === '/time') {
    send(res, 200, 'application/json', JSON.stringify({ time: new Date().toISOString() }));

  } else if (req.method === 'GET' && pathname === '/data') {
    // Bonus: read a JSON file with fs and return it
    fs.readFile(DATA_FILE, 'utf8', (err, text) => {
      if (err) {
        return send(res, 500, 'application/json', JSON.stringify({ error: 'Could not read data file' }));
      }
      send(res, 200, 'application/json', text);
    });

  } else if (req.method === 'GET' && pathname === '/tasks') {
    try {
      send(res, 200, 'text/html; charset=utf-8', await tasksPage());
    } catch (e) {
      send(res, 500, 'text/plain; charset=utf-8', 'Could not build the tasks page');
    }

  } else {
    send(res, 404, 'text/plain; charset=utf-8', 'Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`All tasks:        http://localhost:${PORT}/tasks`);
});
