# Service topology

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/service-topology.md) · [Editable template](../../skills/mermaid-design/assets/templates/service-topology.mmd)

Show where services run and how they connect.

```mermaid
flowchart LR
    accTitle: Image processing topology
    accDescr: The portal calls the upload API. The API and image store run inside the media network.
    portal["Web portal"]
    subgraph media["Media network"]
        upload["Upload API"]
        images[("Image store")]
    end
    portal --> upload --> images
```

## Sample prompt

```text
Use the mermaid-design skill (service-topology blueprint) to create a left-to-right service topology diagram:
- External actor: Public Web App outside the network boundary.
- Inside a named subgraph ("Billing network"): Billing Gateway calls Ledger DB (cylinder store).
- Public Web App sends requests to Billing Gateway.
Include accTitle and accDescr, and return one complete native Mermaid block.
```
