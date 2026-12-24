# Kanban board

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/kanban.mmd)

**Platform team board · Kanban** — Kanban board showing a platform team's work-in-progress across backlog, in-progress, review, and done columns, with the in-progress column over its WIP limit and one blocked card awaiting a vendor maintenance window.

```mermaid
---
title: "Platform team board · Kanban"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .sections .cluster:first-child rect { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .sections .cluster rect { stroke-opacity: 1; }
    .items .node rect { stroke-width: 1px; }
    text, span, p { font-size: 13px; }
  kanban:
    sectionWidth: 250
  themeVariables:
    background: "#ffffff"
    nodeBorder: "#4f5d75"
    textColor: "#2d3142"
    primaryTextColor: "#2d3142"
    cScale0: "#d8dade"
    cScale1: "#d8dade"
    cScale2: "#d8dade"
    cScale3: "#e8cdc3"
    cScale4: "#d8dade"
    cScale5: "#d8dade"
    cScaleLabel0: "#2d3142"
    cScaleLabel1: "#2d3142"
    cScaleLabel2: "#2d3142"
    cScaleLabel3: "#bf4520"
    cScaleLabel4: "#2d3142"
    cScaleLabel5: "#2d3142"
---
kanban
    %% Kanban board showing a platform team's work-in-progress across backlog, in-progress, review, and done columns, with the in-progress column over its WIP limit and one blocked card awaiting a vendor maintenance window.
    backlog[Backlog · 3]
        rate[API rate limiting]@{ ticket: AVA-201, assigned: priya }
        terraform[Terraform module cleanup]@{ ticket: AVA-205, assigned: leo }
        docs[Onboarding docs refresh]@{ ticket: AVA-209, assigned: maya }
    progress[In progress · 4/3 · over WIP limit]
        postgres[Postgres 16 upgrade · blocked]@{ ticket: AVA-118, assigned: sam, priority: Very High }
        k8s[K8s node pool migration]@{ ticket: AVA-142, assigned: priya }
        token[Auth token rotation]@{ ticket: AVA-150, assigned: leo }
        dashboards[Observability dashboards]@{ ticket: AVA-161, assigned: dara }
    review[Review · 2/3]
        flags[Feature flag cleanup]@{ ticket: AVA-176, assigned: nadia }
        sso[Vendor SSO integration · waiting]@{ ticket: AVA-183, assigned: sam }
    done[Done · 2]
        retention[Log retention policy]@{ ticket: AVA-090, assigned: leo }
        cache[CI cache warmup]@{ ticket: AVA-097, assigned: maya }
```
## Sample prompt

```text
Use the mermaid-design skill (kanban template) to create a 4-column engineering Kanban board ("Core API team · Sprint 14"):
- Backlog · 3: three cards with ticket IDs and assignees.
- In progress · 4/3 · over WIP limit (highlight this column in the warm accent tint): four cards, with the top card marked priority: Very High and blocked on a vendor upgrade.
- Review · 2/3: two cards in code review.
- Done · 2: two completed cards.
Return one complete native Mermaid block with the editorial theme.
```
