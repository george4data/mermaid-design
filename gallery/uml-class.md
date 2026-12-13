# UML class diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/uml-class.mmd)

**Payments domain · UML class diagram** — Class diagram showing Card and BankTransfer realizing a PaymentMethod interface, PaymentService depending on PaymentMethod, and Order composed of OrderLine while associated with Customer.

```mermaid
---
config:
  theme: base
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
    PaymentMethod <|.. Card
    PaymentMethod <|.. BankTransfer
    PaymentService ..> PaymentMethod : USES
    Order "1" *-- "1..*" OrderLine
    Order "0..*" -- "1" Customer
    style PaymentMethod fill:#faeae3,stroke:#bf4520,color:#2d3142
```
## Sample prompt

```text
Use the mermaid-design skill (uml-class template) to create a UML class diagram for a notification domain:
- Highlight the interface NotificationChannel (<<interface>> with send() and verify()) as the focal element.
- Realizations: EmailChannel and SlackChannel implementing NotificationChannel.
- Supporting classes: NotificationDispatcher depending on NotificationChannel, and Alert composed of AlertRule items and associated with Recipient.
Return one complete native Mermaid block with the editorial theme.
```
