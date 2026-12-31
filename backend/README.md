# Backend applications

Three applications from a backend course at JAMK (spring 2026), cleaned up for publication.

| Application | Stack | Topic |
|---|---|---|
| [album-api-jwt](album-api-jwt/) | Express, MongoDB, JWT, Vitest | REST API with token authentication and tests |
| [album-app-sessions](album-app-sessions/) | Express, MongoDB, Passport, Pug | Session login and user roles |
| [vehicle-app-postgres](vehicle-app-postgres/) | Express, PostgreSQL, Sequelize, Pug | Relational data, one-to-many relation |

**[See the applications in the browser](https://kjankala.fi/demos/backend/)** without installing anything: recorded requests, responses and screenshots.

To run one, copy `.env.example` to `.env`, fill in your own values, then `npm install` and `npm start`.
For `vehicle-app-postgres` with a database on your own machine, set `DB_SSL=false`. The tests in `album-api-jwt` need no database: `npm test` starts a temporary one.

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
