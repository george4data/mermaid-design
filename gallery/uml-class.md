# UML class diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/uml-class.mmd)

**Payments domain · UML class diagram** — Class diagram showing Card and BankTransfer realizing a PaymentMethod interface, PaymentService depending on PaymentMethod, and Order composed of OrderLine while associated with Customer.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .cluster rect { fill: #f5f5f5; stroke: #dcdde2; }
    .cluster-label text, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.12em; fill: #5a6580; }
    .edgeLabel text { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan, .edgeLabel span { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 10px; }
    .node .name tspan { font-weight: 600; font-size: 14px; }
    .node tspan { font-size: 12px; }
    .node .attribute-type tspan, .node .attribute-keys tspan, .node .attribute-comment tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
  look: classic
  htmlLabels: false
  class:
    diagramPadding: 0
    hideEmptyMembersBox: true
  layout: grid
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 110
    rowGap: 64
    containerPadding: 28
    placements:
      canvas: {row: 0, column: 0}
      PaymentService: {row: 0, column: 0}
      PaymentMethod: {row: 0, column: 1}
      Card: {row: 1, column: 1}
      BankTransfer: {row: 0, column: 2}
      Order: {row: 2, column: 1}
      OrderLine: {row: 2, column: 0}
      Customer: {row: 2, column: 2}
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryBorderColor: "#2d3142"
    nodeBorder: "#2d3142"
    primaryTextColor: "#2d3142"
    classText: "#2d3142"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
    edgeLabelBackground: "#f5f5f5"
---
classDiagram
    accTitle: Payments domain · UML class diagram
    accDescr: Class diagram showing Card and BankTransfer realizing a PaymentMethod interface, PaymentService depending on PaymentMethod, and Order composed of OrderLine while associated with Customer.
    namespace canvas["Payments domain · UML class diagram"] {
        class PaymentMethod {
            <<interface>>
            +authorize(amount: Money) AuthResult
            +capture(ref: String) void
        }
        class Card {
            -number: String
            -expiry: Date
            -cvv: String
        }
        class BankTransfer {
            -iban: String
            -accountHolder: String
        }
        class PaymentService {
            +charge(order: Order) Receipt
        }
        class Order {
            -id: String
            -placedAt: Date
            -total: Money
        }
        class OrderLine {
            -sku: String
            -qty: Int
            -price: Money
        }
        class Customer {
            -id: String
            -name: String
            -email: String
        }
    }
    PaymentMethod <|.. Card
    PaymentMethod <|.. BankTransfer
    PaymentService ..> PaymentMethod : USES
    Order "1" *-- "1..*" OrderLine
    Order "0..*" -- "1" Customer
    style PaymentMethod fill:#faeae3,stroke:#bf4520,color:#2d3142
    style canvas fill:#f5f5f5,stroke:#dcdde2
```
## Sample prompt

```text
Use the mermaid-design skill (uml-class template) to create a UML class diagram for a notification domain:
- Highlight the interface NotificationChannel (<<interface>> with send() and verify()) as the focal element.
- Realizations: EmailChannel and SlackChannel implementing NotificationChannel.
- Supporting classes: NotificationDispatcher depending on NotificationChannel, and Alert composed of AlertRule items and associated with Recipient.
Return one complete native Mermaid block with the editorial theme.
```
