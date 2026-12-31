# Fuel Tracker

A refuelling log for one or more cars: consumption, costs and a consumption chart. The data stays in the
browser's localStorage. Final exercise of a frontend course at JAMK. The user interface is in Finnish.

**Stack:** React, Redux Toolkit, React Router, Recharts, Vite

```bash
npm install
npm run dev
npm test
```

**[Try it in the browser](https://kjankala.fi/demos/fuel-tracker/)**

The start page opens the demo with one button. No account is needed.

## Fixed after the course

- Average consumption included the litres of the first refuel, although no distance is known for it. The result was too high.
- Distances were saved with each refuel, so deleting one left the others wrong. They are now calculated from the odometer
  readings when needed. The calculation is in `src/lib/consumption.js` and has unit tests.
