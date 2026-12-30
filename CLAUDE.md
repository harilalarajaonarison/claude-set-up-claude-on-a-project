# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express API (users and health endpoints) backed by an in-memory store; the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="returns 404" tests/users.test.js` — run tests matching a name
- `npm run lint` — run ESLint

CI runs lint and tests on Node 22.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ "error": "message" }` with the matching status code.

## Architecture

- `server.js` mounts the routers and exports `app`. It only listens when run directly, so tests can import `app` without opening a port; keep that guard.
- `routes/` has one router file per resource. Mount new ones in `server.js`.
- Routes access data only through the functions exported by `db/store.js`, never by holding data themselves.
- Store IDs are numbers and are matched with `===`, so convert `req.params.id` with `Number()` first.
- Store data resets on restart, but is shared by all tests within a file, so don't assert exact user counts.
- `.env` is not loaded automatically (there is no dotenv); set `PORT` in the shell.
