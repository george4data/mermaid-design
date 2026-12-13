# Packet structure

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/packet-structure.mmd)

**Illustrative frame** — Five fields occupy two 32-bit rows.

```mermaid
---
config:
  theme: base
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
