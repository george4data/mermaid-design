# Git graph

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/git-graph.mmd)

**1.2.0 release train** — Main on top. A billing feature merges, main moves one column, release/1.2 is cut from that later commit, a timeout hotfix lands on that branch, v1.2.0 is tagged, and that commit is merged back to main.

```mermaid
gitGraph
    accTitle: 1.2.0 release train
    accDescr: Main on top. A billing feature merges, main moves one column, release/1.2 is cut from that later commit, a timeout hotfix lands on that branch, v1.2.0 is tagged, and that commit is merged back to main.
    commit id: "c0"
    branch "feat/billing" order: 2
    checkout "feat/billing"
    commit id: "c1"
    commit id: "c2"
    checkout main
    merge "feat/billing" id: "merge"
    commit id: "c3"
    branch "release/1.2" order: 1
    checkout "release/1.2"
    commit id: "cut"
    commit id: "hotfix" type: HIGHLIGHT
    commit id: "r1" type: HIGHLIGHT tag: "v1.2.0"
    checkout main
    merge "release/1.2" id: "m2"
```
## Sample prompt

```text
Use the mermaid-design skill (git-graph template) to create a release train Git graph for version 2.4.0:
- Start with initial commit c0 on main, branch feat/webhooks (order 2) with two commits, merge back into main, add one commit on main.
- Cut branch release/2.4 (order 1) from main, add a cut commit, a highlighted hotfix commit for retry backoff, and a highlighted tagged commit v2.4.0, then merge release/2.4 back to main.
Return one complete native Mermaid block.
```
