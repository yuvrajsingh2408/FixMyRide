# FixMyRide - Backend API Documentation

Welcome to the FixMyRide production-ready REST API backend documentation. All endpoints prefix routes with `/api/v1`.

---

## Headers & Global JSON Standards

### Authorization Header
Secure routes require a Bearer Access Token:
`Authorization: Bearer <JWT_ACCESS_TOKEN>`

### Consistent Response Formats

#### Success Output
```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

#### Error Output
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    {
      "field": "email",
      "message": "A valid email address is required"
    }
  ]
}
```

---

## 1. Authentication (`/api/v1/auth`)

### POST `/register`
Registers a new user (Customer or Mechanic).
- **Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "role": "Customer"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Registration successful. Please verify your email.",
    "data": {
      "user": {
        "id": "603d21f8a8462b3ef008e70a",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "Customer",
        "isVerified": false
      }
    }
  }
  ```

### POST `/login`
Authenticates user and returns access and refresh tokens.
- **Payload**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Logged in successfully.",
    "data": {
      "accessToken": "eyJhbGciOi...",
      "refreshToken": "eyJhbGciOi...",
      "user": {
        "id": "603d21f8a8462b3ef008e70a",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "Customer",
        "isVerified": true,
        "profileImage": null
      }
    }
  }
  ```

### POST `/refresh`
Acquires a new access token using a valid refresh token.
- **Payload**:
  ```json
  {
    "refreshToken": "eyJhbGciOi..."
  }
  ```

### POST `/forgot-password`
Mocks sending password reset instructions.
- **Payload**: `{ "email": "john@example.com" }`

### POST `/reset-password`
Resets password using a verification token.
- **Payload**: `{ "token": "abc123token", "newPassword": "newsecurepassword" }`

---

## 2. Users Management (`/api/v1/users`)

### GET `/profile`
Retrieves authenticated user profile. (Requires Auth)

### PUT `/profile`
Updates profile details or profile image (via `profileImage` file upload). (Requires Auth)

### GET `/`
Admin only. Lists paginated platform users.
- **Query Params**: `?page=1&limit=10&role=Mechanic&search=john`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Users retrieved successfully.",
    "data": {
      "users": [...],
      "pagination": { "total": 12, "page": 1, "limit": 10, "pages": 2 }
    }
  }
  ```

---

## 3. Vehicles (`/api/v1/vehicles`)

### POST `/`
Registers a vehicle for the current Customer. (Requires Auth: Customer)
- **Payload**:
  ```json
  {
    "make": "Toyota",
    "model": "Corolla",
    "year": 2021,
    "licensePlate": "MH-12-AB-1234",
    "color": "Silver"
  }
  ```

### GET `/`
Lists all vehicles owned by the authenticated Customer.

---

## 4. Mechanic Profiles (`/api/v1/mechanics`)

### GET `/`
Search & filter mechanics by availability, specializations, or coordinates.
- **Query Params**: `?specialization=Brakes&lat=12.97&lng=77.59&maxDistance=5000`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Mechanics list retrieved.",
    "data": {
      "mechanics": [
        {
          "user": { "name": "Dave Mechanic", "email": "dave@example.com" },
          "hourlyRate": 45,
          "specializations": ["Brakes", "Engine"],
          "rating": 4.8,
          "location": { "type": "Point", "coordinates": [77.59, 12.97] }
        }
      ]
    }
  }
  ```

### PUT `/profile`
Update mechanic fields or upload license documents (files multi-upload). (Requires Auth: Mechanic)

---

## 5. Bookings (`/api/v1/bookings`)

### POST `/`
Creates a booking between a Customer and a Mechanic.
- **Payload**:
  ```json
  {
    "mechanicId": "603d21f8a8462b3ef008e70b",
    "vehicleId": "603d21f8a8462b3ef008e70c",
    "scheduledAt": "2026-07-10T14:30:00Z",
    "totalAmount": 150,
    "paymentMethod": "Card"
  }
  ```

### PUT `/:id/status`
Updates lifecycle status: `Pending`, `Accepted`, `In-Progress`, `Completed`, or `Cancelled`.
- **Payload**: `{ "status": "Completed" }`

---

## 6. Service Requests (`/api/v1/requests`)

### POST `/`
Fires an emergency roadside callout. (Requires Auth: Customer)
- **Payload**:
  ```json
  {
    "vehicleId": "603d21f8a8462b3ef008e70c",
    "title": "Flat tire on highway",
    "description": "Left rear tire is punctured, need immediate spare replacement.",
    "category": "Flat Tire",
    "latitude": 12.9716,
    "longitude": 77.5946
  }
  ```

### GET `/near`
Searches pending requests within proximity for Mechanics.
- **Query Params**: `?lat=12.97&lng=77.59&maxDistance=10000`

---

## 7. Reviews (`/api/v1/reviews`)

### POST `/`
Submits feedback on a completed booking.
- **Payload**:
  ```json
  {
    "bookingId": "603d21f8a8462b3ef008e70d",
    "rating": 5,
    "comment": "Exceptional timing and quick puncture fix!"
  }
  ```

---

## 8. Notifications (`/api/v1/notifications`)

### GET `/`
Fetches user notifications feed and returns total unread counters.

### PUT `/read-all`
Marks all alerts as read.

---

## 9. Complaints (`/api/v1/complaints`)

### POST `/`
Files a support complaint ticket.
- **Payload**: `{ "category": "Billing", "title": "Incorrect tax charges", "description": "I was double taxed on invoice #1234." }`

### PUT `/:id`
Admin updates status (`Pending`, `Investigating`, `Resolved`, `Escalated`) or resolution notes.

---

## 10. Invoices (`/api/v1/invoices`)

### GET `/my-invoices`
Lists billing records for logged-in Customer or Mechanic.

---

## 11. Dashboard Analytics (`/api/v1/dashboard`)

### GET `/admin`
Aggregates active dispatches, platform users, complaints counts, pending roster validations, and total platform revenue logs.

---

## 12. Settings (`/api/v1/settings`)

### GET `/`
Retrieves app configurations.

---

## 13. Reports (`/api/v1/reports`)

### GET `/users`
Streams platform user registries as CSV file downloads. (Admin only)
