# Fan in

Use when several confirmed inputs meet at the same target. Collect the peer inputs, their independent routes, the actual receiving service and any outcome after convergence. Use [data-pipeline](data-pipeline.md) if each input's transformation is the focus.

Use LR and declare peer sources together with comparable labels and shapes. Put the shared destination in one node and emphasize it with its name or position. Use a buffer only when it exists. For a tall column use TB and check that the inputs remain visually comparable.

Check that every source reaches the real shared receiver. Routing two independent feeds through each other is a counterexample because it appears to require one feed before the other.

```mermaid
flowchart LR
    accTitle: Room scheduling intake
    accDescr: The scheduling desk receives independent requests from Mapmaking and Language Studies.
    maps["Mapmaking"] --> desk["Scheduling desk"]
    languages["Language Studies"] --> desk
```
