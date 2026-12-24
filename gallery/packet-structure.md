# Packet structure

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/packet-structure.mmd)

**Illustrative frame** — Five fields occupy two 32-bit rows.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .packetBlock { fill: #ffffff; stroke: #4f5d75; stroke-width: 1px; }
    g:nth-of-type(2) rect.packetBlock:first-of-type { outline: 4000px solid #f5f5f5; }
    .packetBlock:nth-of-type(4) { stroke: #bf4520; fill: #faeae3; }
    .packetLabel { fill: #2d3142; font-size: 13px; font-weight: 600; }
    .packetByte { font-size: 11px; font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; fill: #4f5d75; }
  packet:
    rowHeight: 52
    bitWidth: 28
    paddingX: 10
    paddingY: 22
  themeVariables:
    background: "#f5f5f5"
    primaryColor: "#ffffff"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#4f5d75"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
---
packet
    accTitle: Illustrative frame
    accDescr: Five fields occupy two 32-bit rows.
    0-3: "Version"
    4-7: "Flags"
    8-23: "Length"
    24-31: "Kind"
    32-63: "Sequence"
```

Five fields span two 32-bit rows and retain their original bit ranges.

## Sample prompt

```text
Use the mermaid-design skill (packet-structure template) to create a 32-bit-wide binary packet header diagram ("Telemetry frame · 96 bits"):
- Row 1 (0–31): 0-7 Magic, 8-15 Version, 16-31 Payload Length.
- Row 2 (32–63): 32-63 Trace ID.
- Row 3 (64–95): 64-79 Flags, 80-95 CRC16 Checksum.
Return one complete native Mermaid block with the editorial theme.
```
