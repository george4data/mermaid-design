# Request response

Use when the reader needs sender, recipient or timing of a response. Collect participants, exact message order, replies, guards, retries and the intended start and end. Use [decision](decision.md) when evaluating a rule is the focus.

Declare participants in first-use order. Use solid calls, dashed replies and `alt`/`else` for confirmed alternatives. Use `opt` or `loop` only for real optional or repeated behavior. Name the important reply in the description. If the destination cannot render sequences, retain the fence and explain any important ordering in prose.

Check each message's endpoints and temporal dependencies. An acknowledgment invented for a fire-and-forget signal is a counterexample because it creates a guarantee absent from the facts.

```mermaid
sequenceDiagram
    accTitle: Permit status request
    accDescr: The desk returns the permit status after receiving the record from the registry.
    participant resident as Resident
    participant desk as Permit desk
    participant registry as Registry
    resident->>desk: Request permit status
    desk->>registry: Find permitId
    registry-->>desk: Permit record
    desk-->>resident: Return status
```
