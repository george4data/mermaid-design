# Data pipeline

Use when the reader follows payloads through transformations to storage or consumption. Collect sources, data names, transformations, consumers and real persistence. Use [process](process.md) when activities matter more than the data that changes.

Use LR with transformations as actions and cylinders for persistent stores. Label the edge where the payload changes or the identity is essential. Add a dead-letter destination only when present. Use TB or separate overview and detail if labels crowd at the intended width.

Trace each payload to its destination. A diagram that draws a transient formatter as a cylinder is a counterexample because it implies persistence.

```mermaid
flowchart LR
    accTitle: Water quality data pipeline
    accDescr: A normalizer converts probe readings into samples and persists them in the lab archive.
    probe["Water probe"] -->|Readings| normalize["Normalize readings"]
    normalize -->|Samples| archive[("Lab archive")]
```
