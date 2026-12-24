# Yên Inventory: cloud rollout
Scope: stages 1, 2, 4, 5, 6. No KiotViet integration, no external purchase actions.
## Rollout
- Local planner /sop/inventory/ is independent and uses browser localStorage. Cloud /sop/inventory/cloud/ uses existing yen-hr Auth accounts; no automatic upload of local records.
- Migration yen_inventory_v1 applied to existing yen-hr. Six tables with RLS and manager-only access, no anonymous access, no staff access. No actual stock, price, recipe or sales data seeded.
- Rollback-only SQL test passed: manager inserts catalog/count/recipe/sales/draft, duplicate draft blocked, approval audit stamped, approved record immutable, historical count append-only, unit immutable, future count rejected, staff and anonymous denied. Confirm real browser behavior before merge.
- Security advisor: no new inventory-specific findings; project-level leaked password protection disabled, existing HR private-schema INFO unchanged. Do not change Auth plan or global configuration without approval.
## Daily workflow
1. Manager creates items with consistent units, pack, price, lead, safety days, desired cover and optional shipping minimum.
2. Enter opening stock, measured previous-day consumption if known, and one confirmed inbound lot with date. Corrections append snapshots. Today's snapshot required for recommendations.
3. Create each drink/size, enter ingredient quantities in the item's stock unit (e.g. grams converted to kg); enter full daily sales manually. Actual measured consumption and recipe-estimated consumption are separate. Missing data is not zero; incomplete sales understate estimates.
4. Choose forecast source. Average recorded days over 28 days, blend current weekday if at least two samples, adjust using bounded 7-day trend when enough history; then apply user-entered multiplier. Uses constant adjusted daily demand through horizon, not a trained ML model or per-date calendar engine. Holiday factor is manually entered. No prediction of supplier delays.
5. Create draft from forecast or shipping alternative; only one pending draft per item. Manager approves or cancels. Approved record remains immutable; approval is internal, not an order. Copy approved list and place order manually. Enter actual inbound on subsequent count; no automatic stock adjustment. A manager may approve their own draft.
## Acceptance tests still required
- Sign in with both managers; create sample item in private cloud, count, recipe, sales, verify forecast and one manager's update visible to other after reload; draft, approve and verify list, logout. Avoid real commercial data until production QA. Staff login must be denied.
- Verify responsive widths, browser CSP, API authorization and error handling. Model/static checks passed 14 base + 14 cloud; Node test files added but full Node/browser suite not executed here.
- Real data entry, import, automatic reminders, and scheduled purchase summaries are not part of this v1. No automated order sending.
