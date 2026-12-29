# Chef

Recipes, meal planning and ingredient management.

## [[Repository Service Registry]]

This repository is a proposed provider in the Worldwidebro ecosystem. Confirm the service against the implementation and accountable owner before operational routing.

| Attribute | Proposed assignment |
| --- | --- |
| Service domain | Food |
| Primary consumer | Consumers and food ventures |
| Responsibility | Recipes, meal planning and ingredient management |
| Candidate reference | repo-service-030 |
| Verification | Proposed; verify against README/code |

### [[Service Contract]]

- **Inputs:** Authorized service requests and requirements.
- **Outputs:** Service deliverables and completion evidence.
- **Ownership:** Resolve the repository and consumer IDs with [[IDCrosslink]], and confirm venture ownership in [[VentureRegistry]].
- **Handoff:** Register the provider-to-consumer relationship in [[connections]] with an interface, authorization and evidence; publish verified topology through [[maps]].
- **Evidence:** Record source, revision, operating status and validated results in [[companybrain]]. Use [[SSOT]] for canonical authority and [[IzaOs]] for approved execution.

[Repository service candidates](https://github.com/Worldwidebro/SSOT/blob/main/registries/repository-service-candidates.json) · [Identity](https://github.com/Worldwidebro/IDCrosslink) · [Connections](https://github.com/Worldwidebro/connections) · [Maps](https://github.com/Worldwidebro/maps) · [CompanyBrain](https://github.com/Worldwidebro/companybrain)

## Portfolio handoffs

| Route | What changes hands | Status |
| --- | --- | --- |
| Receive from Nutrition planner | meal brief with serving count and exclusions | Proposed |
| Send to Meal preparation service | recipe version and preparation checklist | Proposed |
| Receive from Grower | available ingredients by season and lot | Proposed |

**Verification gap.** Each row describes a separate candidate exchange. Before enabling it, confirm the owner and interface, then trace a synthetic work ID through both sides. Require one matching receipt on replay. If the receipt is missing, mark the task blocked and return it to the sender for review. Keep private payloads out of Git.

## Nutrition handoffs

Match the serving count and check exclusions before returning a versioned recipe and checklist to the selected personal chef. Unknown ingredients require review.

[Local synthetic examples](contracts/nutrition.v1.json) · [Offline check](https://github.com/Worldwidebro/connections/blob/main/tools/check_nutrition.py) · Proposed only. Use fictional data. No live exchange is enabled by these examples.
