# Todo REST API

A local Node.js and Express exercise with a Finnish-language client. Start in this directory with Node.js 22.12+ and npm.

```bash
npm ci
npm start
```

Open [the local client](http://127.0.0.1:3000). Add a task, mark it complete, reload and delete it.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /todos | List saved tasks |
| POST | /todos | Create a task with a text field |
| PUT | /todos/:id | Set the boolean done field |
| DELETE | /todos/:id | Remove a task |

[Routes](routes/todos.js) delegate storage to the [controller](controllers/todoController.js). [Client code](public/script.js) uses same-origin requests and inserts user text as text nodes.

This adaptation binds to loopback and creates a local data.json file on first write. The single-file store is intended for a single local demo, without authentication or concurrent writers.

[Back to portfolio](../../../README.md)
