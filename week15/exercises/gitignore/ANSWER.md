# Exercise 4: what should Git ignore?

| Item                | Ignore? | Why |
|---------------------|---------|-----|
| `node_modules/`     | Yes | Downloaded code. `npm install` recreates it from package.json. |
| `.env`              | Yes | Holds secrets. Never commit it. |
| `.env.example`      | No  | Placeholder values that document the needed variables. Safe to share. |
| `server.js`         | No  | Your own source code. |
| `package-lock.json` | No  | Pins exact versions so installs are reproducible. |
| `.DS_Store`         | Yes | macOS junk file. |
