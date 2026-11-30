# Blackout Kitchen

A single-file, offline meal planner for a 14-day loss of power, water and gas.

Given a household, a stock of shelf-stable food and one butane burner, it generates
exact per-person portions for every meal of every day, then tracks the three
constraints that actually decide whether the fortnight works:

- **energy** — calories planned against household requirement
- **water** — drinking, cooking and hygiene, against litres on hand
- **fuel** — burner minutes against cartridge capacity

Cooking is designed around water scarcity: absorption-method rice and pasta,
no rinsing of tins, and a no-cook fallback for heatwaves that recovers the
cooking water entirely.

The app is a single self-contained HTML file with no network dependency, because
it has to work during the outage it plans for. Open it, or save it to a phone.

## Notes

The household profile and inventory encoded here are a worked example. Ingredient
energy values are typical per-100 g figures, not read from packaging, and pack
sizes were inferred from unit prices in places. Treat the output as a planning
aid rather than medical or dietetic advice.
