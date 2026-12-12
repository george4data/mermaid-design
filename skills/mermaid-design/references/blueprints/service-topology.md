# Service topology

Use for deployment ownership and directed connections. Collect real boundaries, members, external actors and which endpoint initiates each link. Use [data-pipeline](data-pipeline.md) when payload transformations matter more than containment.

Use LR and named subgraphs with stable IDs. Keep components identifiable by text. Label links for protocols or purpose only when meaningful. Retain isolated components when in scope. Use neutral shapes when the host lacks icons. Honor explicit architecture syntax on compatible destinations and inspect ports and labels.

Trace endpoints and verify each membership independently. Placing a partner API inside the team's network to shorten an edge is a counterexample because it changes ownership.

```mermaid
flowchart LR
    accTitle: Museum ticketing topology
    accDescr: A kiosk outside the ticketing network sends requests to the desk service, which reads the seat store inside the network.
    kiosk["Visitor kiosk"]
    subgraph ticketing["Ticketing network"]
        desk["Desk service"]
        seats[("Seat store")]
    end
    kiosk --> desk --> seats
```
