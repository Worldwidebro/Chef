# Chef OS

A unified culinary operating system for recipes, meal planning, meal preparation, pantry and ingredient intelligence, cookbooks, professional chef businesses, and connected food commerce.

## Product status

Initial **page scaffold**, not a production-ready application. All routes expose explicit planned-capability placeholders. Authentication, persistence, payment, nutrition validation, food safety workflows, and marketplace transactions are not implemented.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requirements: Node.js 20.9+.

## Portals

- **Public:** discover the platform, pricing, chefs, marketplace and learning.
- **Consumer:** recipes, meal plans, meal prep, ingredients, pantry, shopping, cooking, nutrition and cookbooks.
- **Professional chef:** clients, booking, menus, quotes, invoices, catering and culinary portfolio.
- **Kitchen:** production batches, recipes, inventory, staff, compliance and purchasing.
- **Supplier:** catalogs, procurement orders and fulfillment.
- **Admin:** users, roles, integrations, taxonomy, audit and analytics.

## Source of truth

- `src/lib/page-registry.ts`: canonical route definitions and lifecycle status.
- `docs/PAGE_INVENTORY.md`: public and protected portal coverage.
- `docs/ARCHITECTURE.md`: domain models, relationships, API boundaries and security requirements.
- `docs/DELIVERY_PLAN.md`: phased completion plan.
- `registry/REGISTRY_INDEX.md`: proposed domain registries.

## Current scope

This commit scaffolds navigation, routes, UI placeholders and documentation. Planned functionality is labeled as such. It does not claim real meal planning, inventory synchronization, AI cooking or client billing is operational.

## Integration vision

Potential adapters: [[CharlottesTaste]], [[WorldwidebroAgriculture]], [[WorldwideEvents]], [[WorldwideDispatch]], [[WorldwidebroStaffing]], [[WorldwideData]], [[WorldwideLegal]], and [[IZA OS]]. Integrations require separate authorization and engineering.
