# todo-api

A small JSON API for managing todos, built with Express 5 and Node.js. I made it as my first backend project in the Shiera mentorship to practice routing, middleware and error handling.

There's no database. Todos are stored in an array, so everything resets when the server restarts.

## Running it

You need Node 18 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

The server starts on port 3000. Set the `PORT` environment variable if you want a different one.

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/` | Check that the API is running |
| GET | `/todos` | List todos. Add `?done=true` or `?done=false` to filter |
| GET | `/todos/:id` | Get one todo |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/:id` | Change the title or the done status |
| DELETE | `/todos/:id` | Delete a todo (needs an API key) |

A todo looks like this:

```json
{ "id": 1, "title": "Learn Express", "done": false }
```

### Rules

- A title is required, it must be a string, and it needs at least 3 characters.
- The server picks the id. New todos always start with `done: false`.
- `done` has to be `true` or `false`.
- Deleting needs an `x-api-key` header with the value `secret`. This is hardcoded for the exercise, so don't treat it as real security.
- Every error comes back as JSON: `{ "error": "message" }`.

## Examples

```bash
# create a todo
curl -X POST localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Build an API"}'

# mark it as done
curl -X PATCH localhost:3000/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'

# only finished todos
curl "localhost:3000/todos?done=true"

# delete it
curl -X DELETE localhost:3000/todos/2 -H "x-api-key: secret"
```

## Project structure

```
src/
├── app.js               creates the app, adds middleware, mounts the router
├── middleware/
│   ├── logger.js        logs method, url, status and time for each request
│   └── requireKey.js    checks the API key on delete
└── routes/
    └── todos.js         the todo routes and the data
```

The order in `app.js` matters: body parsing, then the logger, then the routes, then the 404 handler, and the error handler last.

## What I'd add next

- A real database instead of the array
- Input validation with a library like Zod
- Reading the API key from an environment variable
- Search with `?search=`