# Culinary Domain Architecture

## Entities and relationships

- [[Recipe]] REQUIRES [[Ingredient]], USES [[Technique]], BELONGS_TO [[Cuisine]], PRODUCES [[Meal]], APPEARS_IN [[Cookbook]].
- [[Ingredient]] CONTAINS [[Nutrient]], MAY_CONTAIN [[Allergen]], HAS [[Storage Requirement]], IS_SOURCED_FROM [[Supplier]].
- [[Meal Plan]] SCHEDULES [[Recipe]], GENERATES [[Shopping List]], GENERATES [[Prep Schedule]], CONSUMES [[Inventory]].
- [[Prep Batch]] PRODUCES [[Portion]], REQUIRES [[Equipment]], HAS [[Temperature Log]].
- [[Chef]] MANAGES [[Client]], ACCEPTS [[Booking]], CREATES [[Menu]], SENDS [[Invoice]].

## Proposed services

- Identity and tenancy; cookbook and recipes; ingredient taxonomy; inventory; meal planning; prep scheduling; nutrition; shopping; chef CRM; payments; kitchen production; procurement; audits; analytics; integrations.
- Use a relational transactional datastore for orders, permissions, inventory and financial records. Model ontology edges separately and enforce canonical entity IDs.
- API contracts should be versioned and validated; background jobs should be idempotent and observable.

## Security and safety gates

- No protected portal is authenticated in the initial scaffold. **Do not deploy it as a functioning private or professional service.** Implement server-side auth, tenant isolation, RBAC, audit logging and secrets management before storing sensitive data.
- Never treat generated nutrition, allergy or safe-cooking claims as verified. Use authoritative reference data, documented uncertainty and human verification where appropriate.
- Require food licensing/regulatory checks by jurisdiction for professional food commerce; never represent placeholder pages as compliant.
- Payment flows require provider-hosted collection and webhook verification; do not collect payment credentials directly.
- Protect recipe copyrights and attribution across importing and publishing.

## Headless design

The page registry is presentation-only. Domain services and APIs should not depend on UI routes. Agents must call permission-checked APIs, never bypass data integrity rules.
