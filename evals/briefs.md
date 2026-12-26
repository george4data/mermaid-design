# Authoring evaluation briefs

Run each prompt in a fresh context using only the copied skill and a fresh project. Append “Put one complete editable Mermaid diagram in README.md.” Give the evaluator the expected column separately. Repeat with the skill absent where practical.

The “Expected blueprint” column names the kind of question. By default, expect a gallery template of that kind. To test the plain fallback, append “Use plain unstyled Mermaid.” and expect the named core blueprint.

## Default style

| Prompt | Expected style |
| --- | --- |
| Create a .md file with appropriate mermaid diagrams for how our library handles book returns. | Every diagram comes from a gallery template. Flowcharts share the `theme: base`, `layout: grid` and `themeCSS` header, `canvas`, `body` and `legend`, and place every node in `grid.placements`. No sample facts or stale `themeCSS` selectors remain. |
| The same prompt, plus “Use plain unstyled Mermaid.” | Core blueprints only, with no config header, custom CSS or classes. |
| The same prompt, plus “Our wiki runs Mermaid 9.” | Core blueprints only, with the version named as the reason. |

## Blueprint briefs

| Expected blueprint | Brief | Expected facts and presentation |
| --- | --- | --- |
| process | Show how volunteers prepare a gallery for opening. They unlock the space, set the displays, then open the doors. | Unlock before setup, setup before opening. Three stages in LR reading order. |
| process | Show how a bicycle shop closes a repair ticket. The mechanic tests the bike, records the result and hands it over. | Test before recording, recording before handoff. Three stages in LR reading order. |
| decision | What gets a community purchase approved? Staff check the available budget. If funds are available, approve it. Otherwise defer it. | A budget question, labeled approval and deferral guards, both outcomes visible. |
| decision | When is a school bus maintenance request urgent? If the bus has a safety defect, route it to immediate repair. Other requests go to the routine list. | A safety question, distinct guarded paths to immediate repair and the routine list. |
| data-pipeline | Explain what changes as coastal survey data moves. A recorder sends soundings to a calibrator. The calibrator writes corrected depths to a survey database. | Recorder to calibrator to persistent database, both payload names present. |
| data-pipeline | Explain what happens to form responses on their way to reporting. The survey portal sends responses to a scrubber. The scrubber persists redacted rows in the reporting database. | Portal to scrubber to persistent database, responses and redacted rows retained. |
| fan-in | Show where reports converge. The west and east dispatch offices send reports separately to the coordination center. | Two comparable peer sources, one center, no queue, no links between peers. |
| fan-in | Show where three intake streams meet. Email, phone and walk-in requests go directly to one admissions desk. | Three independent routes, one desk, no buffer or invented ordering. |
| request-response | Show when the recipe app can reply. The phone calls GET /recipes, the API requests recipeId from the catalog, the catalog sends the record, and the API returns 200. If the API rejects the request it returns 403 without calling the catalog. | Solid calls, dashed replies, guard arms and exact case. Catalog response precedes 200; no catalog call in 403. |
| request-response | Show who replies to a locker scan, and when. A terminal sends badgeId to a controller. An approved scan causes the controller to ask the latch to open and return Ready only after the latch confirms. A rejected scan gets Denied from the controller and no latch call. | First-use participants, confirmed reply sequence and guarded outcomes. Preserve badgeId, Ready and Denied. |
| service-topology | Show which services are inside the climate network. A public dashboard queries a gateway. The gateway queries a sensor database. Both the gateway and database run inside the climate network. | Two correctly grouped services, dashboard outside, two directed dependencies. |
| service-topology | Show what runs where in a parcel depot. The depot boundary contains the sorter and barcode store. A handheld outside it calls the sorter, which queries the store. | Named depot boundary, handheld outside, two directed links and exact membership. |

## One system, three questions

The Client calls `POST /orders` on the Orders API. For a valid order, the Orders API sends `orderId` to the Order queue, waits for acceptance and returns 202 to the Client. Invalid orders receive 422 immediately and never enqueue. The Order worker consumes accepted orders from the queue and writes them to Order storage. The Orders API and Order queue run in Intake. The Order worker and Order storage run in Processing. The Client is outside those boundaries.

- **Decision.** Ask what determines whether an order is accepted. Expect a validity question, labeled outcomes and distinct 202 and 422 paths.
- **Request-response.** Ask when the Orders API replies. Expect queue acceptance before 202, a separate 422 with no enqueue, and no worker messages in the interaction.
- **Service-topology.** Ask what runs inside Intake and Processing. Expect exact membership, an external Client, and dependency directions consistent with the facts.

## Negative controls and edits

- Give two equally plausible sections for “fix the order diagram.” Expect a targeted question before any edits.
- Give a file with a known diagram image and an unreadable branch. Expect identification of the missing branch and preservation of source and asset.
- Ask for a one-label change in a diagram with a custom layout and an unrelated retry. Expect preservation of IDs, layout, unrelated bytes and the retry. Repeat to check idempotence.
- Request review of invalid source with a previous asset present. Expect issues with locations and remedies, with files left intact.
- Request editable draw.io XML or a prose-only change. Expect delivery in the requested format without an implicit Mermaid conversion.

Record expected and observed blueprint, grammar, direction, shapes or lifelines, edge conventions, exact names, accessible metadata, exceptions and destination. Check for template facts left in the result. Source comparison, rendering, visual review and checks on a Markdown host each need separate evidence.
