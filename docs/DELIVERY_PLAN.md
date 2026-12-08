# Delivery Plan and Definition of Done

| Phase | Goal | Required acceptance tests |
|---|---|---|
| P0 | Route scaffold and docs | route registry unique, all internal nav resolves, typecheck/build |
| P1 | Identity and tenancy | login, logout, MFA path, RBAC, negative-access tests |
| P2 | Recipes and ingredient ontology | CRUD, versions, unit conversion, validated imports |
| P3 | Personal planning and pantry | meal calendar, pantry adjustments, deterministic grocery aggregation |
| P4 | Meal prep and guided cooking | schedules, portions, storage warnings, timer state |
| P5 | Cookbook and nutritional insights | editor, PDF export, verified nutrient source mapping |
| P6 | Chef CRM and commercial workflow | client management, booking, quotes, invoices, authorization checks |
| P7 | Kitchen, procurement and suppliers | lot tracking, cost/yield, purchase order state machine, audit trail |
| P8 | Marketplace and integrations | payments, refunds, webhooks, legal review, supplier permissions |
| P9 | Intelligence, analytics and scale | monitored AI outputs, agent approvals, system and load testing |

## Completion rule

A route is not 'complete' until it has UI states (loading, empty, error, success), documented API contracts, authorization tests, persistence, accessibility coverage, analytics, tests, and owner approval. Mark current status as `scaffolded` until verified.

## Immediate implementation backlog

1. Add automated install/build/typecheck/route-registry checks in CI.
2. Select DB, authentication provider, migrations and tenant/RBAC model.
3. Implement canonical recipes/ingredients and import flows.
4. Implement weekly meal planner and consolidated grocery list.
5. Add pantry and prep scheduling with unit-tested conversions and food-safety disclosures.
6. Only then enable protected chef, supplier and administrative workflows.
