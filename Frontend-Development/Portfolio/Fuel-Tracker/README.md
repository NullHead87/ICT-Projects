# Fuel Tracker

A Finnish-language React demo for recording fill-ups by car. Redux Toolkit manages the selected vehicle and entries. Recharts plots consumption against the fill-up history.

Run from this directory with Node.js 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite and choose **Avaa demo**. Enter two example fill-ups for the same car with increasing odometer readings. Check the summary and refresh to verify local persistence.

- [Entry form](src/components/RefuelForm.jsx)
- [State management](src/features/fuel/fuelSlice.js)
- [Consumption chart](src/components/ConsumptionChart.jsx)

The portfolio edition replaces the classroom sign-in with a demo button. Browser storage is shared within the same browser profile and origin. Use sample data only.

[Back to portfolio](../../../README.md)

## Checking the calculation

Use full fills and increasing odometer readings. The first entry sets the baseline. Its cost and volume count towards purchases, but its fuel was not consumed during the measured distance.

| Odometer | Volume | Price per litre |
| --- | --- | --- |
| 1,000 km | 40 L | €1.80 |
| 1,600 km | 42 L | €1.80 |

The summary should show 600 km, 82 litres purchased, €147.60 spent and **7.0 L/100 km**. Deleting the baseline resets the interval. Partial fills and missing purchases make the resulting estimate unreliable.
