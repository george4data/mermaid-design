# Decision

Use when a known condition determines the result. Collect the input, guard, distinct outcomes and any downstream recovery. Use [request-response](request-response.md) when reply timing is the question.

Use TB and a diamond with a question. Put distinct guard labels on the outgoing edges and show the rejected outcome as visibly as the accepted one. Add nested decisions only for additional rules that affect the required answer. Use an explicit outcome label as the focal point if color is unavailable.

Trace every guard to its real outcome. A diamond labeled “Validation” with two unlabeled outgoing edges is a counterexample because the reader cannot trace which rule yields which outcome.

```mermaid
flowchart TB
    accTitle: Building access decision
    accDescr: An active pass opens the gate. An inactive pass requires a desk check.
    scan["Scan pass"] --> active{"Pass active?"}
    active -->|Yes| open["Open gate"]
    active -->|No| desk["Check at desk"]
```
