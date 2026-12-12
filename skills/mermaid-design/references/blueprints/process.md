# Process

Use for a progression of activities with a defined start and result. Collect the stage order, outcomes and any confirmed return path. Use [decision](decision.md) when the branching rule is the focus.

Use LR with action labels and declared stages in reading order. Use TB when constrained by column width. Include a failed stage or retry when supplied and label any return arrow with its trigger. Omit actors and artifacts that do not affect the progression. Emphasize the result in the title or terminal label.

Trace start to finish and any return path. A row of component names is a counterexample because it shows deployment inventory without explaining what happens next.

```mermaid
flowchart LR
    accTitle: Exhibit preparation
    accDescr: The team unpacks the exhibit, checks its condition and mounts it.
    unpack["Unpack exhibit"] --> check["Check condition"] --> mount["Mount exhibit"]
```
