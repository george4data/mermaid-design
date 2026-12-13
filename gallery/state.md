# State machine

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/state.mmd)

**Article lifecycle** — State machine showing an article moving from Draft through In Review and Published to Archived, including rejection and revision.

```mermaid
---
config:
  theme: base
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#4f5d75"
    stateBkg: "#ffffff"
    stateBorder: "#4f5d75"
    stateLabelColor: "#2d3142"
    transitionColor: "#4f5d75"
    transitionLabelColor: "#2d3142"
    specialStateColor: "#2d3142"
    lineColor: "#4f5d75"
    edgeLabelBackground: "#f5f5f5"
    labelBackgroundColor: "#f5f5f5"
---
stateDiagram-v2
    accTitle: Article lifecycle
    accDescr: State machine showing an article moving from Draft through In Review and Published to Archived, including rejection and revision.
    direction LR
    state "Draft · unpublished" as draft
    state "In Review · awaiting approval" as reviewing
    state "Published · live on site" as published
    state "Archived · noindex · hidden · redirect retained" as archived
    [*] --> draft: CREATE
    draft --> reviewing: SUBMIT
    reviewing --> published: APPROVE
    published --> archived: EXPIRE
    archived --> [*]: PURGE
    reviewing --> draft: REJECT · REVISE
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class published focal
```
## Sample prompt

```text
Use the mermaid-design skill (state template) to create a left-to-right state machine for a subscription invoice lifecycle:
- States: Draft (editable), Open (awaiting payment), Paid (settled · receipt sent — make this the focal state), Past Due (dunning active), Void (canceled).
- Include transitions: FINALIZE, PAY, FAIL_PAYMENT, RETRY_SUCCESS, CANCEL, and terminal transitions from Paid and Void.
Return one complete native Mermaid block with the editorial theme.
```
