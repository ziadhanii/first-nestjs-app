# First NestJS App

A RESTful messages CRUD API built with NestJS and TypeScript. It uses a layered architecture (controller, service, repository) with DTO validation via `ValidationPipe` and persists messages locally to `messages.json`.

## Technologies Used

- **NestJS (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`)** — Node.js backend framework with Express
- **TypeScript** — Statically typed JavaScript
- **class-validator & class-transformer** — Request payload validation and transformation (`CreateMessageDto` + global `ValidationPipe`)
- **Node.js `fs/promises`** — Local JSON file storage (`messages.json`)
- **RxJS** — Reactive extensions used by NestJS
- **Jest & Supertest** — Unit and end-to-end testing
- **ESLint & Prettier** — Linting and code formatting

## Project Structure

```text
├── http Client/                 # Sample .http requests for testing endpoints
├── src/
│   ├── main.ts                  # Application entry point and global ValidationPipe setup
│   └── messages/
│       ├── dtos/
│       │   └── create-message.dto.ts
│       ├── messages.controller.ts
│       ├── messages.controller.spec.ts
│       ├── messages.module.ts
│       ├── messages.repository.ts
│       └── messages.service.ts
├── test/                        # End-to-end test configuration and specs
├── messages.json                # Local JSON data store for messages
└── package.json
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/messages` | List all messages |
| `GET` | `/messages/:id` | Get a single message by ID |
| `POST` | `/messages` | Create a new message (`{ "content": "..." }`) |
| `PUT` | `/messages/:id` | Update a message by ID (`{ "content": "..." }`) |
| `DELETE` | `/messages/:id` | Delete a message by ID |

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the application:**
   ```bash
   # development
   npm run start

   # watch mode
   npm run start:dev

   # production mode
   npm run start:prod
   ```
   The server listens on `http://localhost:3000` by default (or `process.env.PORT`).

3. **Run tests:**
   ```bash
   # unit tests
   npm run test

   # e2e tests
   npm run test:e2e
   ```
