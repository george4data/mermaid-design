# User journey

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/journey.mmd)

**Trial to paid: the first week** — Five stages share the same columns across the sentiment curve, actions and touchpoints.

```mermaid
---
title: "Trial to paid: the first week"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodeLabel, .label text, .label { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
    path.flowchart-link:nth-of-type(9) { stroke: #bf4520; }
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
    %% Five stages share the same columns across the sentiment curve, actions and touchpoints.
    columns 1
    block:canvas
        columns 35
        heading(["Trial to paid: the first week"]):35
        space:4 stageNumber1["STAGE 1"]:6 stageNumber2["STAGE 2"]:6 stageNumber3["STAGE 3"]:6 stageNumber4["STAGE 4"]:6 stageNumber5["STAGE 5"]:6 space
        space:4 stage1["Sign up"]:6 stage2["First run"]:6 stage3["Invite team"]:6 stage4["Hit the limit"]:6 stage5["Upgrade"]:6 space

        high["HIGH"]:3 high_left[" "] signup((" ")):6 space:6 invite((" ")):6 space:12 high_right[" "]
        space:35
        neutral["NEUTRAL"]:3 neutral_left[" "] space:6 first_run((" ")):6 space:12 upgrade((" ")):6 neutral_right[" "]
        space:35
        low["LOW"]:3 low_left[" "] space:18 limit((" ")):6 space:6 low_right[" "]

        space:3 action_left[" "] space:30 action_right[" "]
        actions["ACTIONS"]:3 space create["Create workspace"]:6 import_data["Import first dataset"]:6 add_team["Add 3 teammates"]:6 blocked["Export blocked mid-report"]:6 plan["Pick annual plan"]:6 space
        space:22 warning["NO WARNING AT 80%"]:6 space:7
        space:22 pricing["PRICING PAGE IS 3 CLICKS AWAY"]:6 space:7

        space:3 touch_left[" "] space:30 touch_right[" "]
        touchpoints["TOUCHPOINTS"]:3 space form["signup form"]:6 wizard["onboarding wizard"]:6 email["email invite"]:6 modal["in-app modal"]:6 billing["billing page"]:6 space

        space:3 legend_left[" "] space:30 legend_right[" "]
        legend["LEGEND"]:3 space curve_key["—●— Sentiment curve"]:6 trough_key["—●— Trough stage"]:6 pain_key["▱ Pain marker"]:6 space:13
    end

    high_left -.- high_right
    neutral_left -.- neutral_right
    low_left -.- low_right
    action_left --- action_right
    touch_left --- touch_right
    legend_left --- legend_right
    signup === first_run
    first_run === invite
    invite === limit
    limit === upgrade

    classDef stage fill:none,stroke:none,color:#2d3142,font-weight:bold
    class stage1,stage2,stage3,stage4,stage5 stage
    classDef heading fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:12px
    class stageNumber1,stageNumber2,stageNumber3,stageNumber4,stageNumber5,high,neutral,low,actions,touchpoints,legend heading
    classDef textOnly fill:none,stroke:none,color:#2d3142
    class create,import_data,add_team,blocked,plan textOnly
    classDef touchpoint fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:13px
    class form,wizard,email,modal,billing touchpoint
    classDef anchor fill:none,stroke:none,color:transparent
    class high_left,high_right,neutral_left,neutral_right,low_left,low_right,action_left,action_right,touch_left,touch_right,legend_left,legend_right anchor
    classDef sentiment fill:#4f5d75,stroke:#4f5d75
    class signup,first_run,invite,upgrade sentiment
    classDef trough fill:#bf4520,stroke:#bf4520
    class limit trough
    classDef pain fill:#faeae3,stroke:#bf4520,color:#bf4520,stroke-dasharray:3 3,font-family:monospace,font-size:11px
    class warning,pricing pain
    classDef key fill:none,stroke:none,color:#4f5d75,font-size:12px
    class curve_key,pain_key key
    classDef accentKey fill:none,stroke:none,color:#bf4520,font-size:12px
    class trough_key accentKey
    style canvas fill:#f5f5f5,stroke:#dcdde2
    classDef caption fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:12px
    class heading caption
```

User journey map of a new trial user across five stages, showing actions, touchpoints, and a sentiment curve that dips at the usage-limit stage before recovering at upgrade.

Horizontal rules separate the sentiment plot, actions, and touchpoints. Both pain notes sit under Hit the limit.

## Sample prompt

```text
Use the mermaid-design skill (journey template) to create a 5-stage user journey map titled "Onboarding to first report: the first 10 minutes":
- Stages: 1. Sign in, 2. Connect DB, 3. Pick template, 4. Fix permissions (trough / focal pain point), 5. Share report.
- Plot sentiment dots across HIGH, NEUTRAL, and LOW bands connected by a thick sentiment curve (dipping to LOW at Stage 4 and recovering to HIGH at Stage 5).
- Below horizontal rules, align ACTIONS, two dashed accent pain callouts under Stage 4 ("NO READ-ONLY SQL SNIPPET", "ERRORS HIDE ROLE NAME"), TOUCHPOINTS, and a LEGEND row.
Return one complete native Mermaid block with the editorial theme.
```
