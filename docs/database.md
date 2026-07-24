# FixMyRide Database Documentation

This document records the Mongoose schemas, collection constraints, index designs, and model relationships.

---

## 1. Database Entity Relationship (ER) Model

```mermaid
erDiagram
    TENANT ||--o{ USER : "has members"
    USER ||--o{ BOOKING : "places dispatch"
    MECHANIC_PROFILE ||--o{ BOOKING : "completes jobs"
    USER ||--|| MECHANIC_PROFILE : "associated profile"
    BOOKING ||--|| INVOICE : "generates invoice"
    USER ||--o{ FLEET_VEHICLE : "manages fleets"
    BOOKING ||--o{ FRAUD_ALERT : "scans risks"
```

---

## 2. Core Collections Schema Registry

### User Collection
- `name`: String (required)
- `email`: String (unique, index)
- `password`: String
- `role`: String (enum: `['Customer', 'Mechanic', 'Admin']`)
- `status`: String (enum: `['Active', 'Suspended']`)
- `tenant`: ObjectId (ref: `Tenant`, index)
- `loyaltyPoints`: Number
- `walletBalance`: Number

### Booking Collection
- `customer`: ObjectId (ref: `User`, required, index)
- `mechanic`: ObjectId (ref: `User`, required, index)
- `vehicle`: ObjectId (ref: `Vehicle`)
- `status`: String (enum: `['Pending', 'Accepted', 'InProgress', 'Completed', 'Cancelled']`)
- `totalAmount`: Number
- `paymentStatus`: String (enum: `['Pending', 'Paid', 'Refunded']`)
- `scheduledAt`: Date

### FleetVehicle Collection
- `owner`: ObjectId (ref: `User`, required, index)
- `licensePlate`: String (unique)
- `make`: String
- `model`: String
- `odometer`: Number
- `fuelStatus`: Number

### Tenant Collection
- `name`: String (required)
- `subdomain`: String (unique)
- `apiKey`: String (unique)
- `branding`: Object (primaryColor, secondaryColor, theme)
- `subscriptionTier`: String (enum: `['Free', 'Growth', 'Enterprise']`)

---

## 3. Index Optimizations Registry
The following fields are indexed to speed up API queries under high concurrent loads:
1. `User.email` (Unique lookup index)
2. `User.tenant` (Tenant lookup index)
3. `Booking.customer` & `Booking.mechanic` (Job logs indexes)
4. `FleetVehicle.owner` (Fleet lookup index)
5. `SystemConfig.key` (Unique operational params lookup index)
