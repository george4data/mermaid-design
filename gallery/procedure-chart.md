# Procedure chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/procedure-chart.mmd)

**An expense claim waits a day for its approver** — A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.

```mermaid
---
title: "An expense claim waits a day for its approver"
config:
  theme: base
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
---
block
    %% A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.
    columns 5
    r1c1["STEP"] r1c2["PERSONNEL"] r1c3["REQUESTER"] r1c4["APPROVER"] r1c5["FINANCE OFFICE"]
    r2c1["01"] r2c2["Completes claim · requester ·
    EXP-001-01"] r2c3["Claim created · EXP-001-02 · 15
    min"] space space
    r3c1["02"] r3c2["Takes claim to approver ·
    requester · EXP-001-03"] r3c3["Claim moved · EXP-001-04 · 40 m"] r3c4["EXP-H1 Requester → Approver"] space
    r4c1["03"] space space r4c4["Claim waited in tray · EXP-001-05
    · 1 d"] space
    r5c1["04"] r5c2["Checks receipt against claim ·
    approver · EXP-001-06"] space r5c4["Claim verified · EXP-001-07 · 10
    min"] space
    r6c1["05"] r6c2["Sends claim to finance · approver
    · EXP-001-08"] space r6c4["Claim moved · EXP-001-09"] r6c5["EXP-H2 Approver → Finance office"]
    r7c1["06"] r7c2["Keys amount into voucher · finance
    office · EXP-001-10"] space space r7c5["Amount taken off · EXP-001-11 · 5
    min → Voucher created · EXP-001-12"]
    r8c1["07"] r8c2["Files claim · finance office ·
    EXP-001-13"] space space r8c5["Claim filed · EXP-001-14 · 2 min"]
    r9c1["08"] r9c2["Releases voucher to bank · finance
    office · EXP-001-15"] space space r9c5["Voucher released to bank ·
    EXP-001-16"]
    r10c1["ARTIFACTS"] r10c2["EXP-001-A1 · Expense claim form · 1 copy · requester · filed"]:2 r10c3["EXP-001-A2 · Payment voucher · 1 copy · finance · moved out"]:2

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r1c2,r1c3,r1c4,r1c5,r2c1,r3c1,r4c1,r5c1,r6c1,r7c1,r8c1,r9c1,r10c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r3c2,r3c3,r3c4,r5c2,r5c4,r6c2,r6c4,r6c5,r7c2,r7c5,r8c2,r8c5,r9c2,r9c5 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c4 focal
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r10c2,r10c3 subtle
```

EXP-001 was charted on 2026-11-27 by J. Doe, with a total charted time of 1 d 32 min. The ordered grid retains the handoffs, two artifacts and one-day wait. Operation symbols are represented by labels.

## Sample prompt

```text
Use the mermaid-design skill (procedure-chart template) to create a multi-column procedure chart ("A vendor invoice waits two days for budget sign-off"):
- Columns: ROLE / STEP, OPERATIONS, AP CLERK (Invoice form), BUDGET OWNER (Approval tray), TREASURY (Payment batch).
- Trace 7 ordered steps from invoice receipt through coding, a focal 2-day delay waiting in the budget owner's tray, approval, and ACH payout, keeping spacer rows/columns clean.
Return one complete native Mermaid block with the editorial theme.
```
