# Backend applications

Three applications from a backend course at JAMK (spring 2026), cleaned up for publication.

| Application | Stack | Topic |
|---|---|---|
| [album-api-jwt](album-api-jwt/) | Express, MongoDB, JWT, Vitest | REST API with token authentication and tests |
| [album-app-sessions](album-app-sessions/) | Express, MongoDB, Passport, Pug | Session login and user roles |
| [vehicle-app-postgres](vehicle-app-postgres/) | Express, PostgreSQL, Sequelize, Pug | Relational data, one-to-many relation |

**[See the applications in the browser](https://kjankala.fi/demos/backend/)** without installing anything: recorded requests, responses and screenshots.

## Local setup

These are independent course applications (H06, H07 and H10 respectively). Use Node.js 22.12+ and npm.
In one application directory, run the following in Git Bash or a Unix shell. Copy the example only on first setup.

```bash
npm ci
cp -n .env.example .env
```

Edit the local `.env` and start a dedicated test database. Run `npm start` from the same directory.
All three HTTP servers listen on 127.0.0.1 only. The portfolio demos are static recordings.

| App | Port | Configuration |
|---|---:|---|
| JWT | 3000 | Start MongoDB, check MONGO_URI and generate JWT_SECRET. Run npm test for the API suite. |
| Sessions | 3001 | Use a separate MongoDB database and SESSION_SECRET. After registration, run `npm run make-admin -- username` to promote a test user. |
| Vehicles | 5001 | Set DATABASE_URL to `postgres://USER:PASSWORD@127.0.0.1:5432/vehicles` with your own credentials and an existing database. URL-encode special characters. Set DB_SSL=false only for a local server without TLS. |

Generate **a different value for each secret** locally and paste it into its own file.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Commit only `.env.example`. Never paste credentials into HTTP examples or screenshots.
The JWT tests start a temporary MongoDB instance and may download its binary on first run.
The vehicle app creates missing tables without resetting the database. Use the returned IDs in requests.http.

## Security fixes made after the course

A review of the code before publication turned up these problems, now fixed:

| Application | Problem | Fix |
|---|---|---|
| album-app-sessions | The registration form let anyone choose the role `admin` | New accounts are always normal users; administrators are set with a server-side script |
| album-app-sessions | Session cookie had no `SameSite` or `Secure` setting | `HttpOnly`, `SameSite=Lax`, and `Secure` in production |
| album-api-jwt | `GET /users` listed names and email addresses without login | A valid token is required |
| album-api-jwt | Search text went into a regular expression as is | Special characters are escaped |
| album-api-jwt, vehicle-app-postgres | Internal error messages were sent to the client | A generic message is returned and the details are logged |
| vehicle-app-postgres | The database certificate was not verified | Verification is on by default |

`vehicle-app-postgres` has no login, so it is meant for local use only.
