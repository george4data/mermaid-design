# Request-response

[Blueprint catalog](../../skills/mermaid-design/references/blueprints.md) · Core blueprint · [Blueprint guide](../../skills/mermaid-design/references/blueprints/request-response.md) · [Editable template](../../skills/mermaid-design/assets/templates/request-response.mmd)

Show who sends each message and when the response is returned.

```mermaid
sequenceDiagram
    accTitle: Session check
    accDescr: The gateway asks the session service about active sessions. Expired sessions receive 401.
    participant client as Client
    participant gateway as Gateway
    participant session as Session service
    client->>gateway: GET /session
    alt Active session
        gateway->>session: Read sessionId
        session-->>gateway: Session record
        gateway-->>client: 200 OK
    else Expired session
        gateway-->>client: 401 Unauthorized
    end
```

## Sample prompt

```text
Use the mermaid-design skill (request-response blueprint) to create a sequence diagram for checking shipment status:
- Participants in first-use order: Customer, Tracking API, Carrier Registry.
- Customer calls GET /shipments/{id} on Tracking API, Tracking API queries trackingId from Carrier Registry, Carrier Registry replies with Shipment status, and Tracking API returns 200 OK to Customer.
Use solid calls and dashed replies, include accTitle and accDescr, and return one complete native Mermaid block.
```
