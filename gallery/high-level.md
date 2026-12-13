# High-level architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/high-level.mmd) · [Reference-style SVG](previews/high-level.svg)

**High-level architecture · End-to-end stack** — External sources feed NiFi, and Trino and MinIO supply the modeling layer that powers Superset dashboards. Apache Airflow orchestrates the workflow.

![High-level architecture screenshot with sources stacked on the left, the analytics pipeline across the center, and Identity Manager below](previews/high-level-layout.svg)

Solid arrows carry data forward. Rust highlights the path through MinIO. Dashed arrows indicate Airflow triggers and the storage return path to Trino.

## Sample prompt

```text
Use the mermaid-design skill (high-level template) to create a left-to-right end-to-end system overview for a SaaS analytics platform:
- Client tier: Web Dashboard and Mobile SDK.
- Edge & API tier: API Gateway routing to an Ingestion Service and a Query Engine (make Query Engine the focal component).
- Data & Platform tier: ClickHouse Warehouse, Postgres Metadata DB, and Object Storage, plus an Observability sidebar.
Place the stage ribbon above the grid, group source cards on the left and platform services on the right, and put cross-cutting identity services in the bottom band. Use rounded orthogonal arrows for data, dashed arrows for orchestration and feedback, and one accent color for the focal path. Keep inlet edge IDs ordered from top to bottom so the arrows enter the receiving card in the same order.
Return one complete native Mermaid block with the editorial theme.
```
