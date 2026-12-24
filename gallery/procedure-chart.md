# Procedure chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/procedure-chart.mmd)

**An expense claim waits a day for its approver** — A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.

```mermaid
---
config:
  theme: base
  look: classic
  layout: grid
  htmlLabels: false
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#4f5d75"
    secondaryColor: "#e9ebf1"
    tertiaryColor: "#f0f0f1"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
    edgeLabelBackground: "#f5f5f5"
    clusterBkg: "#f0f0f1"
    clusterBorder: "#bfc0c0"
  themeCSS: |
    .node tspan, .edgeLabel tspan, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
    .node tspan[font-weight="bold"] { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; font-size: 14px; font-weight: 600; }
    .node tspan.text-outer-tspan { font-size: 14px; }
    .edgeLabel .label { transform: translate(0, -7px); }
    .edgeLabel text { text-anchor: middle; paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan { font-size: 10px; }
    .cluster-label tspan { font-size: 10px; letter-spacing: 0.14em; fill: #5a6580; }
    .legend tspan[font-weight="bold"] { fill: #2e5aa8 !important; font: 11px "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .legend tspan[font-style="italic"] { fill: #bf4520 !important; font-style: normal; }
    .cluster-label text { transform: translate(0, 8px); }
    .node rect, .cluster rect { rx: 6px; ry: 6px; }
    .edge-pattern-dotted { stroke-dasharray: 5 4; }
  flowchart:
    diagramPadding: 0
    padding: 11
    minNodeWidth: 0
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 20
    rowGap: 34
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      hp: {row: 0, column: 2}
      hr: {row: 0, column: 4}
      ha: {row: 0, column: 6}
      hf: {row: 0, column: 8}
      n1: {row: 1, column: 0}
      n2: {row: 2, column: 0}
      n3: {row: 3, column: 0}
      n4: {row: 4, column: 0}
      n5: {row: 5, column: 0}
      n6: {row: 6, column: 0}
      n7: {row: 7, column: 0}
      n8: {row: 8, column: 0}
      p1: {row: 1, column: 1}
      p2: {row: 2, column: 1}
      p4: {row: 4, column: 1}
      p5: {row: 5, column: 1}
      p6: {row: 6, column: 1}
      p7: {row: 7, column: 1}
      p8: {row: 8, column: 1}
      p1t: {row: 1, column: 2, horizontalAlign: left}
      p2t: {row: 2, column: 2, horizontalAlign: left}
      p4t: {row: 4, column: 2, horizontalAlign: left}
      p5t: {row: 5, column: 2, horizontalAlign: left}
      p6t: {row: 6, column: 2, horizontalAlign: left}
      p7t: {row: 7, column: 2, horizontalAlign: left}
      p8t: {row: 8, column: 2, horizontalAlign: left}
      q1: {row: 1, column: 3}
      q2: {row: 2, column: 3}
      q1t: {row: 1, column: 4, horizontalAlign: left}
      q2t: {row: 2, column: 4, horizontalAlign: left}
      a3: {row: 3, column: 5}
      a4: {row: 4, column: 5}
      a5: {row: 5, column: 5}
      a3t: {row: 3, column: 6, horizontalAlign: left}
      a4t: {row: 4, column: 6, horizontalAlign: left}
      a5t: {row: 5, column: 6, horizontalAlign: left}
      f6: {row: 6, column: 7}
      f7: {row: 7, column: 7}
      v6: {row: 6, column: 9}
      v8: {row: 8, column: 9}
      f6t: {row: 6, column: 8, horizontalAlign: left}
      f7t: {row: 7, column: 8, horizontalAlign: left}
      v6t: {row: 6, column: 10, horizontalAlign: left}
      v8t: {row: 8, column: 10, horizontalAlign: left}
---
flowchart TB
    accTitle: An expense claim waits a day for its approver
    accDescr: A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.
    subgraph canvas["EXPENSE CLAIM REIMBURSEMENT · EXP-001 · CHARTED TIME 1 D 32 MIN"]
        subgraph body[" "]
            hp["PERSONNEL"]:::heading
            hp@{ shape: text }
            hr["REQUESTER"]:::heading
            hr@{ shape: text }
            ha["APPROVER"]:::heading
            ha@{ shape: text }
            hf["FINANCE OFFICE"]:::heading
            hf@{ shape: text }
            n1["01"]:::heading
            n1@{ shape: text }
            n2["02"]:::heading
            n2@{ shape: text }
            n3["03"]:::heading
            n3@{ shape: text }
            n4["04"]:::heading
            n4@{ shape: text }
            n5["05"]:::heading
            n5@{ shape: text }
            n6["06"]:::heading
            n6@{ shape: text }
            n7["07"]:::heading
            n7@{ shape: text }
            n8["08"]:::heading
            n8@{ shape: text }
            p1(("•"))
            p2(("⇩"))
            p4{"✓"}
            p5(("⇩"))
            p6(("•"))
            p7(("•"))
            p8(("⇩"))
            p1t["`**Completes claim**
            requester · EXP-001-01`"]:::note
            p1t@{ shape: text }
            p2t["`**Takes claim to approver**
            requester · EXP-001-03`"]:::note
            p2t@{ shape: text }
            p4t["`**Checks receipt against claim**
            approver · EXP-001-06`"]:::note
            p4t@{ shape: text }
            p5t["`**Sends claim to finance**
            approver · EXP-001-08`"]:::note
            p5t@{ shape: text }
            p6t["`**Keys amount into voucher**
            finance office · EXP-001-10`"]:::note
            p6t@{ shape: text }
            p7t["`**Files claim**
            finance office · EXP-001-13`"]:::note
            p7t@{ shape: text }
            p8t["`**Releases voucher to bank**
            finance office · EXP-001-15`"]:::note
            p8t@{ shape: text }
            q1("•")
            q2(("⇩"))
            q1t["`**Claim created**
            EXP-001-02 · 15 min`"]:::note
            q1t@{ shape: text }
            q2t["`**Claim moved**
            EXP-001-04 · 40 m`"]:::note
            q2t@{ shape: text }
            a3["D"]:::focal
            a3@{ shape: delay }
            a4{"✓"}
            a5(("⇩"))
            a3t["`**Claim waited in tray**
            EXP-001-05 · 1 d`"]:::headingFocal
            a3t@{ shape: text }
            a4t["`**Claim verified**
            EXP-001-07 · 10 min`"]:::note
            a4t@{ shape: text }
            a5t["`**Claim moved**
            EXP-001-09`"]:::note
            a5t@{ shape: text }
            f6("⟩")
            f7["F"]
            f7@{ shape: flip-tri }
            v6("•")
            v8(("⇩"))
            f6t["`**Amount taken off**
            EXP-001-11 · 5 min`"]:::note
            f6t@{ shape: text }
            f7t["`**Claim filed**
            EXP-001-14 · 2 min`"]:::note
            f7t@{ shape: text }
            v6t["`**Voucher created**
            EXP-001-12`"]:::note
            v6t@{ shape: text }
            v8t["`**Voucher released to bank**
            EXP-001-16`"]:::note
            v8t@{ shape: text }
        end
        legend["`EXP-001-A1 Expense claim form · 1 copy · source requester · filed
        EXP-001-A2 Payment voucher · 1 copy · source finance · moved out
        □ Origination · ○ Operation · ⇩ Move · *D Delay* · ▽ File · ◇ Inspection · ⟩ Information take-off`"]:::legend
    end
    p1 --- p2 --- p4 --- p5 --- p6 --- p7 --- p8
    q1 --- q2
    q2 -->|EXP-H1| a3
    a3 --- a4 --- a5
    a5 -->|EXP-H2| f6
    f6 --- f7
    f6 --> v6
    v6 --- v8

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef note fill:none,stroke:none,color:#2d3142
```

EXP-001 was charted on 2026-11-27 by J. Doe, with a total charted time of 1 d 32 min. The ordered grid retains the handoffs, two artifacts and one-day wait. Circles, diamonds, a delay symbol and a file triangle mark each activity.

## Sample prompt

```text
Use the mermaid-design skill (procedure-chart template) to create a multi-column procedure chart ("A vendor invoice waits two days for budget sign-off"):
- Columns: ROLE / STEP, OPERATIONS, AP CLERK (Invoice form), BUDGET OWNER (Approval tray), TREASURY (Payment batch).
- Trace 7 ordered steps from invoice receipt through coding, a focal 2-day delay waiting in the budget owner's tray, approval, and ACH payout.
Return one complete native Mermaid block with the editorial theme.
```
