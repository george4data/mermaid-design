# Data pipeline

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/data-pipeline.md) · [Editable template](../../skills/mermaid-design/assets/templates/data-pipeline.mmd)

Follow data through a transformation to storage.

```mermaid
flowchart LR
    accTitle: Metrics data pipeline
    accDescr: Collectors send measurements to an aggregator that writes rollups to the metrics store.
    collector["Collector"] -->|Measurements| aggregate["Aggregate readings"]
    aggregate -->|Rollups| metrics[("Metrics store")]
```

## Sample prompt

```text
Use the mermaid-design skill (data-pipeline blueprint) to create a left-to-right data pipeline diagram:
- Telemetry Collector sends Raw events to a Schema Validator, which writes Validated records to an Analytics Warehouse (cylinder store).
Label both payload transitions, include accTitle and accDescr, and return one complete native Mermaid block.
```
