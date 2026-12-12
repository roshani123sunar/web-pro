# Week 15: Node.js tasks (one project)

```
npm install
npm start
```
Then open **http://localhost:3000/tasks** to see every task, its code and its output on one page.

| Task | Where |
|------|-------|
| Node.js Server (lab) | `server.js` (routes `/`, `/time`, `/data`, 404) |
| Practice Exercises 1-4 | `exercises/` |
| Practice Challenge: Grade Calculator | `grade-calculator/` |
| Personal page | `personal-page/NodeWork.jsx` + `NodeWork.css` (Node.js page of the React portfolio) |

Lab routes: `GET /` Welcome, `GET /time` JSON time, `GET /data` reads `data.json` (bonus), anything else 404.
`GET /tasks` is an extra page that gathers everything for checking.
The port is read from `.env` (`PORT=3000`); `.env` is not committed, `.env.example` is.
