# Fan-in

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/fan-in.md) · [Editable template](../../skills/mermaid-design/assets/templates/fan-in.mmd)

Show independent inputs converging on a shared destination.

```mermaid
flowchart LR
    accTitle: Incident intake
    accDescr: Monitoring and support submit reports independently to the incident desk.
    monitoring["Monitoring"] --> desk["Incident desk"]
    support["Support"] --> desk
```

## Sample prompt

```text
Use the mermaid-design skill (fan-in blueprint) to create a left-to-right convergence diagram showing three independent intake channels feeding one shared receiver:
- Email intake, Web form, and Phone hotline all connect directly to the Triage desk with no intermediate queue or links between channels.
Include accTitle and accDescr, and return one complete native Mermaid block.
```
