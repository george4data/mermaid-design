# Gantt chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/gantt.mmd)

**Q2 product launch · 12-week plan** — Gantt chart showing a twelve-week product launch from market research and interviews through design review, development, beta testing, and launch.

```mermaid
---
config:
  theme: base
  themeVariables:
    background: "#f5f5f5"
    titleColor: "#2d3142"
    textColor: "#2d3142"
    sectionBkgColor: "#f5f5f5"
    altSectionBkgColor: "#ececec"
    sectionBkgColor2: "#f5f5f5"
    gridColor: "#bfc0c0"
    taskBkgColor: "#dce0e7"
    taskBorderColor: "#4f5d75"
    taskTextColor: "#2d3142"
    taskTextDarkColor: "#2d3142"
    taskTextOutsideColor: "#2d3142"
    activeTaskBkgColor: "#dce0e7"
    activeTaskBorderColor: "#4f5d75"
    critBkgColor: "#faeae3"
    critBorderColor: "#bf4520"
---
gantt
    accTitle: Q2 product launch · 12-week plan
    accDescr: Gantt chart showing a twelve-week product launch from market research and interviews through design review, development, beta testing, and launch.
    title Q2 product launch · 12-week plan
    dateFormat YYYY-MM-DD
    axisFormat %b
    tickInterval 1month
    todayMarker off
    section DISCOVERY
    Market research : research, 2026-04-01, 14d
    User interviews : interview, 2026-04-08, 14d
    section DESIGN
    Wireframes : wireframe, 2026-04-22, 14d
    Prototype : prototype, 2026-04-29, 21d
    Design review · GATE : crit, gate, 2026-05-20, 7d
    section LAUNCH
    Development : develop, 2026-05-13, 28d
    Beta testing : beta, 2026-06-03, 14d
```

The source gives relative Q2 weeks. The template uses an illustrative 2026 calendar to place the same task starts and durations.

## Sample prompt

```text
Use the mermaid-design skill (gantt template) to create a 12-week Q3 mobile app launch Gantt chart (2026-07-01 to 2026-09-23):
- Section RESEARCH: Competitor audit (14d), Customer interviews (14d overlapping after 7d).
- Section BUILD: Design system (14d), Core app build (28d), Security review · GATE (7d, mark as crit focal task).
- Section RELEASE: Private beta (21d), App store launch (7d).
Turn off todayMarker and format axis ticks by month.
Return one complete native Mermaid block with the editorial theme.
```
