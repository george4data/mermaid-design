# Process

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/process.md) · [Editable template](../../skills/mermaid-design/assets/templates/process.mmd)

Show what happens next in an ordered workflow.

```mermaid
flowchart LR
    accTitle: Equipment checkout
    accDescr: Staff find the equipment, scan it and record the handoff.
    locate["Find equipment"] --> scan["Scan equipment"] --> handoff["Record handoff"]
```

## Sample prompt

```text
Use the mermaid-design skill (process blueprint) to create a left-to-right ordered workflow diagram showing how a support team handles a hardware return:
- Receive parcel -> Inspect hardware condition -> Issue refund.
Keep labels short and action-oriented, include accTitle and accDescr, and return one complete native Mermaid block.
```
