# Blueprint catalog

These six plain templates are the fallback. Use them when the user asks for plain, minimal or unstyled Mermaid, or when the destination is known to run a version that cannot draw the [gallery templates](screenshot-templates.md). Otherwise start from a gallery template.

Pick by the relationship the reader needs to trace. Honor an explicit grammar when compatible with the destination. These templates use standard shapes and labels for Markdown hosts that support their grammar.

| Blueprint | Reader question and distinguishing cue | Nearest alternative | Grammar | Template |
| --- | --- | --- | --- | --- |
| [process](blueprints/process.md) | What happens next? Ordered stages and outcomes | Decision for rules that choose an outcome | Flowchart LR | [Source](../assets/templates/process.mmd) |
| [decision](blueprints/decision.md) | What determines the outcome? A condition and distinct branches | Request-response for when a reply is sent | Flowchart TB | [Source](../assets/templates/decision.mmd) |
| [data-pipeline](blueprints/data-pipeline.md) | What changes as data moves? Payload, transformation and destination | Process for the order of activities | Flowchart LR | [Source](../assets/templates/data-pipeline.mmd) |
| [fan-in](blueprints/fan-in.md) | Where do separate inputs converge? Peer paths to a shared target | Data pipeline for transformations | Flowchart LR | [Source](../assets/templates/fan-in.mmd) |
| [request-response](blueprints/request-response.md) | Who calls whom and when does the reply arrive? Message order and guards | Decision for which rule governs the outcome | Sequence | [Source](../assets/templates/request-response.mmd) |
| [service-topology](blueprints/service-topology.md) | What runs where and depends on what? Deployment groups and directed links | Data pipeline for payload changes | Grouped flowchart LR | [Source](../assets/templates/service-topology.mmd) |

Adapt the chosen template to the supplied facts. Keep confirmed failures and retries. Remove every sample label, ID, branch, group and description that does not apply. For another Mermaid grammar, author in that grammar and verify what the destination supports.
