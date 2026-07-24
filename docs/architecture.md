# FixMyRide Architecture Design Specifications

This document outlines the multi-tenant systems architecture, database flowcharts, and external services integrations.

---

## 1. System High-Level Topology

```mermaid
graph TD
    Client[Web Browser Client] -->|HTTP / WebSocket| Nginx[NGINX Reverse Proxy]
    Nginx -->|Load Balanced| Node1[Backend server - Node 1]
    Nginx -->|Load Balanced| Node2[Backend server - Node 2]
    
    Node1 -->|Queries| Mongo[(MongoDB Database)]
    Node2 -->|Queries| Mongo
    
    Node1 -->|Cache / Queues| Redis[(Redis Server)]
    Node2 -->|Cache / Queues| Redis
    
    Redis -->|Job Runners| Workers[BullMQ Worker runners]
```

---

## 2. Authentication Flow (Refresh Token Rotation)

```mermaid
sequenceDiagram
    participant C as Client App
    participant A as Auth Middleware
    participant D as Mongoose DB
    
    C->>A: POST /api/v1/auth/login
    A->>D: Validate credentials
    D-->>A: Credentials OK
    A-->>C: Response: AccessToken + Secure Cookie (RefreshToken)
    
    Note over C, A: Request with expired AccessToken
    C->>A: GET /api/v1/users/profile
    A-->>C: Error: Invalid or Expired Token (401)
    
    C->>A: POST /api/v1/auth/refresh (send Secure Cookie)
    A->>D: Match active token in whitelist & rotate
    D-->>A: Match Success & token rotated
    A-->>C: Response: New AccessToken + Rotated RefreshToken
```

---

## 3. Real-Time Socket.IO Dispatch Mapping

```mermaid
graph LR
    Customer[Customer Request] -->|Socket Emit: requestAssistance| Server[Backend Server Socket]
    Server -->|EventBus trigger| Matcher[AI Recommender Score]
    Matcher -->|Query active| Mechanics[Available Mechanics]
    Server -->|Socket Emit: mechanicLocation| Customer
    Mechanics -->|Socket Emit: locationUpdate| Server
```

---

## 4. Payment Integration (Stripe & Razorpay)

```mermaid
sequenceDiagram
    participant U as Customer Client
    participant B as Backend Server
    participant P as Payment Gateway API
    
    U->>B: POST /api/v1/payment/checkout
    B->>P: Create Payment Intent Session
    P-->>B: Session ID & ClientSecret
    B-->>U: Intent payload response
    U->>P: Submit credit card parameters
    P-->>U: Capture confirm success
    P->>B: Webhook callback (payment.succeeded)
    B->>B: Trigger Billing Queue (generate invoice)
```

---

## 5. Enterprise AI Pipelines Flowchart

```mermaid
graph TD
    Request[Roadside service request] --> Route[Optimize path ETA]
    Route --> Recommend[AI Rank score active mechanics]
    Recommend --> Fraud[Fraud Threat scanner check]
    
    Fraud -->|Risk level low| Dispatch[Confirm dispatch]
    Fraud -->|Risk level high| Flag[Create FraudAlert log]
```
