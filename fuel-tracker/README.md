# Fuel Tracker

A refuelling log for one or more cars: consumption, costs and a consumption chart. The data stays in the
browser's localStorage. Final exercise of a frontend course at JAMK. The user interface is in Finnish and English. No .env file is needed.

**Stack:** React, Redux Toolkit, React Router, Recharts, Vite

```bash
npm ci
npm test
npm run lint
npm run build
npm run dev
```

**[Try it in the browser](https://kjankala.fi/demos/fuel-tracker/)**

The start page opens the demo with one button. No account is needed.

## Fixed after the course

- Average consumption included the litres of the first refuel, although no distance is known for it. The result was too high.
- Distances were saved with each refuel, so deleting one left the others wrong. They are now calculated from the odometer
  readings when needed. The calculation is in `src/lib/consumption.js` and has unit tests.

- Entries now require a valid date, a unique whole-kilometre reading per vehicle and positive fuel volume and price. Historical entries are allowed if the odometer readings remain consistent.

## Limits and deployment

The calculation assumes full tanks and a complete fill-up history. Exiting the demo keeps the records in this browser.
Use sample data on shared devices. The language switch reloads the view, so save edits before switching.
To publish the static demo, replace the contents of the portfolio's `demos/fuel-tracker/` with the contents of `dist/`.
