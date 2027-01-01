# First NestJS App
**Live:** https://first-nestjs-app.runasp.net/swagger


A small NestJS REST API that does CRUD on messages and keeps them in a local `messages.json` file. The point of the project is the layering: controller, service and repository as separate Nest providers, with DTO validation on the way in.

## Live demo

- API base: **https://first-nestjs-app.runasp.net** - Swagger UI at [`/swagger`](https://first-nestjs-app.runasp.net/swagger), try [`/messages`](https://first-nestjs-app.runasp.net/messages)

Runs on MonsterASP.NET's free plan as a long-lived Node process (`npm install`, `npm run build`, then `node dist/main.js`), deployed by Git from the `master` branch. The process has a writable disk, so the full CRUD flow works: `POST /messages` writes to `messages.json` and the next `GET` shows it. Keep it that way - do not wrap this app in a serverless function, because a serverless filesystem is read-only and every write would start returning 500.

## Stack

- NestJS 11 on Express, TypeScript
- `class-validator` / `class-transformer` with a global `ValidationPipe`
- Node `fs/promises` for the JSON file store
- Jest + Supertest (scaffold tests, see Status)

## Structure

```text
src/
  main.ts                        bootstrap + global ValidationPipe
  messages/
    messages.controller.ts       HTTP layer, 404 when an id is missing
    messages.service.ts          thin pass-through to the repository
    messages.repository.ts       reads and writes messages.json
    messages.module.ts           wires controller, service and repository
    dtos/create-message.dto.ts   { content: string }
    messages.controller.spec.ts  scaffold unit test
messages.json                    the data store
http Client/                     sample .http requests for every endpoint
```

## Design notes

- Three providers with one job each: the controller validates HTTP concerns and throws `NotFoundException`, the service forwards calls, the repository owns persistence. The repository is injected into the service and the service into the controller, so swapping the storage would only touch the repository.
- `ValidationPipe` is global, and `CreateMessageDto` requires `content` to be a string.
- Messages are stored as one JSON object keyed by id; ids are random numbers below 9999 (`Math.floor(Math.random() * 9999)`), so a collision overwrites an existing message.
- `PUT /messages/:id` is an upsert: updating an id that does not exist creates it. `DELETE` on a missing id still reports success.
- `messages.json` is read relative to the working directory, so the app has to be started from the project root.

## Status

All five endpoints work against the JSON file.

Not built: any real database, unique or non-guessable ids, auth, or content length limits.

Tests: both suites are scaffold leftovers and fail. `messages.controller.spec.ts` builds the controller without providing `MessagesService`, and `test/app.e2e-spec.ts` imports `src/app.module`, which does not exist in this project.

## Run it

```bash
npm install
npm run start:dev     # or: npm run start
```

The server listens on `http://localhost:3000` (or `PORT`).

| Method | Path | Body |
| --- | --- | --- |
| GET | `/messages` | - |
| GET | `/messages/:id` | - |
| POST | `/messages` | `{ "content": "..." }` |
| PUT | `/messages/:id` | `{ "content": "..." }` |
| DELETE | `/messages/:id` | - |

Sample calls are in `http Client/`.
