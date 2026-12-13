# Decision

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/decision.md) · [Editable template](../../skills/mermaid-design/assets/templates/decision.mmd)

Show how a condition leads to distinct outcomes.

```mermaid
flowchart TB
    accTitle: Seat assignment
    accDescr: A confirmed reservation receives a seat. An unconfirmed reservation goes to the waitlist.
    lookup["Look up reservation"] --> confirmed{"Reservation confirmed?"}
    confirmed -->|Yes| assign["Assign seat"]
    confirmed -->|No| waitlist["Join waitlist"]
```

## Sample prompt

```text
Use the mermaid-design skill (decision blueprint) to create a top-to-bottom decision diagram showing whether a purchase order is auto-approved:
- Submit purchase order -> Decision: "Within team budget?"
- Yes -> Auto-approve order
- No -> Route to finance review
Keep both outcomes clearly visible with labeled guards, include accTitle and accDescr, and return one complete native Mermaid block.
```
