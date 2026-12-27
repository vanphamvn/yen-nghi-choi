# Six daily checklists — December 27, 2026
## Source reconciliation
The owner supplied a morning opening note. Existing morning checklist had opening doors, machine/POS, change, ice, tea, garden, furniture, floors, glass, washroom, music/fan and final inspection.
| Note | Update in morning-open |
|---|---|
| Music | Start early for energy |
| Sweep yard | Explicit sweep and collect litter |
| Carry out furniture, arrange, clean, table cards | Separate furniture and table card steps |
| Iced tea: discard old, clean container, ice/new tea, prioritize low-volume or five-day-old tea | Discard old iced tea, wash container/spigot; use fresh or in-date labeled tea only; prioritize in-date near-expiry or low-volume containers; explicitly reject five-day-old or expired brewed tea |
| Glass doors | Retained |
| Sweep indoors | Added separate step |
| Mop floor | Retained |
| Thorough WC, lavabo, mirror | Combined and supplies check |
| Replace trash liners at counter/WC | Added |
| Bring tea to ice container | Inspect labels and transfer only working quantity to clean cooler; keep remainder refrigerated |
| Wipe cups and spoons | Check cleanliness and use dedicated clean utensil if wiping |
| Wipe counter and lucky cat separately with disposable paper | Added |
| Pick, wash and hold garnish leaves in cold water | Added |
Other five checklists are proposed operating procedures based on existing opening, midday and evening tasks, not verbatim owner instructions. Daytime closing is a handover, not shop shutdown. Evening closing retains POS reconciliation, cleaning, cold storage and security.
## Migration
New shift slugs are separate from morning/noon/evening; each uses version 1 with unique IDs per shift. Do not delete or update old templates or old runs. Legacy local storage v1 remains at /sop/checklist/legacy/; new storage uses v2. Cloud legacy option allows existing drafts and historical records but no new legacy run through new UI. Old clients can still create legacy runs until cutover. No historical records migrated or counted as completed in new templates. Existing RLS, authenticated membership, immutable completion, revision checks unchanged.
## Acceptance
Apply supabase/yen-ops-six-shifts.sql only after project ACTIVE_HEALTHY and verify actual constraint name/definition. Verify 9 templates (three old, six new), historical record counts unchanged, manager and staff access, independent shift runs, immutable completion, and prior history. Perform preview browser tests for mobile, print pagination and real login. Do not merge until DB migration and browser checks succeed.
