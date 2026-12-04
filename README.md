# BranchBraid demo session API

A synthetic backend for demonstrating cross-repository API impact in BranchBraid.
It returns a made-up timestamp and implements no real authentication.

Run `node server.mjs`, then request `http://localhost:3000/api/session`.
Compare `main` to `change/rename-expiry` using `openapi.json` and `GET /api/session`.
