# Git graph

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/git-graph.mmd)

**1.2.0 release train** — Main on top. A billing feature merges, main moves one column, release/1.2 is cut from that later commit, a timeout hotfix lands on that branch, v1.2.0 is tagged, and that commit is merged back to main.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    line.branch { stroke: #dcdde2; stroke-dasharray: 2 4; }
    .arrow { stroke: #4f5d75; stroke-width: 1.5px; }
    .commit { fill: #2d3142; stroke: #2d3142; r: 6px; }
    .commit-merge { fill: #f5f5f5; r: 3px; }
    .commit.hotfix, .commit.r1 { fill: #bf4520; stroke: #bf4520; }
    .commit-label, .tag-label { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
    .branchLabel text { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 12px; }
    .commit-label { paint-order: stroke; stroke: #f5f5f5; stroke-width: 4px; }
    .commit-label-bkg { opacity: 0; }
    .branchLabelBkg { fill: #f5f5f5; stroke: none; }
    line.branch0 { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
  themeVariables:
    background: "#f5f5f5"
    git0: "#4f5d75"
    gitBranchLabel0: "#2d3142"
    git1: "#4f5d75"
    gitBranchLabel1: "#2d3142"
    git2: "#4f5d75"
    gitBranchLabel2: "#2d3142"
    commitLabelColor: "#4f5d75"
    commitLabelBackground: "#f5f5f5"
    tagLabelColor: "#2d3142"
    tagLabelBackground: "#ffffff"
    tagLabelBorder: "#4f5d75"
  gitGraph:
    rotateCommitLabel: false
    diagramPadding: 40
---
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
    commit id: "hotfix"
    commit id: "r1" tag: "v1.2.0"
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
