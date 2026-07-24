# 🚗 FixMyRide – Enterprise Multi-Tenant Roadside Vehicle Assistance & Mechanic Booking Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)](https://github.com/YOUR_USERNAME/FixMyRide)
[![Node.js Version](https://img.shields.io/badge/Node.js-v20%2B-blue.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/React-v19-blue.svg)](https://react.dev/)

**FixMyRide** is a full-stack, enterprise-grade multi-tenant SaaS platform engineered to deliver instant roadside assistance, dispatch mechanics, manage commercial fleets, perform AI-assisted visual diagnostics, and handle secure digital invoicing.

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Tech Stack](#-tech-stack)
4. [Architecture & System Design](#-architecture--system-design)
5. [Repository Directory Structure](#-repository-directory-structure)
6. [Quick Start & Installation](#-quick-start--installation)
7. [Environment Variables Guide](#-environment-variables-guide)
8. [Running Locally](#-running-locally)
9. [Deployment Guide (Vercel & Render)](#-deployment-guide-vercel--render)
10. [API Architecture & Documentation](#-api-architecture--documentation)
11. [Authentication & Security](#-authentication--security)
12. [Payments Engine](#-payments-engine)
13. [AI & Visual Diagnostic Modules](#-ai--visual-diagnostic-modules)
14. [Google Maps & Live GPS Tracking](#-google-maps--live-gps-tracking)
15. [Socket.IO Real-Time Engine](#-socketio-real-time-engine)
16. [Admin Console & SuperAdmin Portal](#-admin-console--superadmin-portal)
17. [Future Scope](#-future-scope)
18. [Screenshots](#-screenshots)
19. [Author & Acknowledgments](#-author--acknowledgments)
20. [License](#-license)

---

## 🚘 Project Overview

FixMyRide solves on-road vehicle breakdown emergencies by instantly connecting stranded drivers with nearest verified mechanics. Built on a scalable **MERN** architecture (MongoDB, Express, React, Node), the platform provides dedicated web interfaces for **Customers**, **Mechanics**, and **System Administrators**, alongside corporate fleet management portals and white-label multi-tenant subdomains.

---

## ✨ Key Features

### 🏢 Multi-Tenant SaaS Engine
- Subdomain tenant resolver (e.g., `fleet.fixmyride.com`) isolating tenant assets, limits, and pricing structures.
- White-label theme color customizers and dynamic domain resolution.

### 📍 Real-Time Dispatch & GPS Tracking
- Dynamic location broadcasting via Socket.IO WebSockets.
- Google Maps API integration computing ETA, traffic density, and live mechanic route tracking.

### 🧠 AI Diagnostics & Predictive Maintenance
- **Visual AI Scanner**: Analyzes uploaded breakdown photos (e.g. flat tires, engine smoke) to auto-diagnose fault severity.
- **Predictive Maintenance Twins**: Evaluates sensor metrics (battery voltage, tire pressure) to forecast failure risks.
- **AI Smart Dispatch**: Matches requests to nearby mechanics based on distance, rating, specialization, and current workload.

### 💳 Dual Payment Gateway Engine
- **Stripe Checkout**: Integrated card payments and automated session webhooks.
- **Razorpay**: Integrated INR wallet/card/UPI payment creation and cryptographic signature verification.
- In-app wallet points & loyalty rewards system.

### 📊 Corporate Fleet Administration
- Batch vehicle telemetry registration, preventive service scheduling, driver assignment, and expense analytics.

---

## 🛠 Tech Stack

| Layer | Technologies & Tools |
| :--- | :--- |
| **Frontend SPA** | React 19, Vite, Tailwind CSS, Framer Motion, Context API |
| **Backend API** | Node.js, Express.js, CommonJS Router Architecture |
| **Database** | MongoDB Atlas, Mongoose ODM (Pooled Connections) |
| **Caching & Queues** | Redis Cache, In-memory Fallback engine |
| **Real-time Engine** | Socket.IO Client & Server (WebSocket fallback) |
| **Cloud Storage** | Cloudinary v2 API for media & diagnostic images |
| **DevOps & Containers** | Docker, Docker Compose, Kubernetes Manifests, Nginx |
| **Testing & Quality** | Vitest, Node Native Test Runner, Oxlint |

---

## 🏗 Architecture & System Design

```
                     ┌────────────────────────┐
                     │    Client Browsers     │
                     └───────────┬────────────┘
                                 │ HTTP / WSS
                                 ▼
                     ┌────────────────────────┐
                     │  Vercel Frontend SPA   │
                     └───────────┬────────────┘
                                 │ REST API / Sockets
                                 ▼
                     ┌────────────────────────┐
                     │  Render Express API    │
                     └────┬──────────┬────────┘
                          │          │
         ┌────────────────┴─┐      ┌─┴────────────────┐
         │  MongoDB Atlas   │      │   Redis Cache    │
         └──────────────────┘      └──────────────────┘
```

---

## 📂 Repository Directory Structure

```
FixMyRide/
├── backend/
│   ├── config/             # MongoDB, Redis, Cloudinary connectors
│   ├── controllers/        # Express API request handlers
│   ├── middleware/         # JWT auth, tenant resolvers, CORS & rate limiters
│   ├── models/             # Mongoose database models & schemas
│   ├── routes/             # Versioned Express routes (/api/v1, /api/v2, /api/v3)
│   ├── services/           # Payment, PDF, Cloudinary, SMS, Mailer services
│   ├── socket/             # Socket.IO event listeners & presences
│   ├── tests/              # Test suites and native test runner
│   ├── package.json        # Backend dependencies & npm scripts
│   └── server.js           # Server entry point & HTTP listener
├── docs/                   # System architecture & deployment manuals
├── src/                    # Frontend React 19 source code
│   ├── components/         # Reusable UI components & modals
│   ├── context/            # Global React state providers
│   ├── landing/            # Public marketing website pages
│   ├── layouts/            # Dashboard layout wrappers
│   ├── pages/              # Customer, Mechanic, and Admin portals
│   ├── routes/             # AppRoutes SPA router configuration
│   └── services/           # Axios HTTP client & API interceptors
├── .github/                # GitHub workflows & issue/PR templates
├── .env.example            # Master environment variable template
├── Dockerfile              # Production multi-stage Dockerfile
├── docker-compose.prod.yml # Docker Compose production setup
├── index.html              # HTML5 entry shell
├── package.json            # Root frontend dependencies & scripts
├── render.yaml             # Render deployment configuration
├── vercel.json             # Vercel deployment & security headers
└── vite.config.js          # Vite production bundler configuration
```

---

## ⚡ Quick Start & Installation

### Prerequisites
- Node.js (version 20 or higher)
- npm (version 10 or higher)
- MongoDB instance (Local or MongoDB Atlas Cluster)

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/FixMyRide.git
cd FixMyRide
```

### 2. Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

---

## 🔐 Environment Variables Guide

Copy `.env.example` to generate your local configuration:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

### Key Environment Parameters:
- `MONGODB_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret key for signing access tokens.
- `JWT_REFRESH_SECRET`: Secret key for refresh tokens.
- `VITE_API_URL`: Backend API base URL (`http://localhost:5000/api`).
- `VITE_SOCKET_URL`: Socket.IO server URL (`http://localhost:5000`).
- `CLOUDINARY_CLOUD_NAME`: Cloudinary media cloud name.
- `STRIPE_SECRET_KEY` / `RAZORPAY_KEY_ID`: Payment gateway keys.

---

## 🚀 Running Locally

### Start Backend API Server:
```bash
cd backend
npm run dev
```

### Start Frontend Application:
```bash
# In the project root directory
npm run dev
```

The application will be accessible at `http://localhost:5173`.

---

## 🌐 Deployment Guide (Vercel & Render)

See [`docs/DEPLOYMENT.md`](file:///c:/Users/yuvra/OneDrive/Desktop/VS%20Code/Roadside%20Vehicle%20Assistance%20&%20Mechanic%20Booking%20Platform/docs/DEPLOYMENT.md) for full step-by-step instructions.

### Deployment Summary:
- **Frontend**: Deployed on **Vercel** with automatic rewrite rules (`vercel.json`).
- **Backend**: Deployed on **Render** as a Node.js Web Service (`render.yaml`).
- **Database**: **MongoDB Atlas** Cloud Cluster.
- **Media**: **Cloudinary** CDN.

---

## 📡 API Architecture & Documentation

The API follows RESTful standards mounted under `/api/v1/`:

| Endpoint Category | Base Path | Key Functionality |
| :--- | :--- | :--- |
| **Health** | `/health`, `/live`, `/ready` | Microservice health & metrics probes |
| **Auth** | `/api/v1/auth` | Login, Register, Refresh Token, Logout |
| **Bookings** | `/api/v1/bookings` | Create, Track, Accept, & Complete requests |
| **Mechanics** | `/api/v1/mechanics` | Profile, Availability, Nearby radius search |
| **Payments** | `/api/v1/payment` | Stripe Checkout & Razorpay Order creation |
| **Fleet** | `/api/v1/fleet` | Enterprise fleet vehicle telemetry |
| **AI Modules** | `/api/v1/ai` | Smart dispatch & diagnostic image analysis |

---

## 🔐 Authentication & Security

- **JWT Dual Tokens**: Short-lived access tokens (15m) paired with refresh tokens (7d).
- **Security Middlewares**: `helmet` security headers, `express-mongo-sanitize` parameter scrubbing, `xss-clean` input sanitization, and IP rate limiting.

---

## 💳 Payments Engine

Supports both international payments (Stripe Checkout) and domestic Indian payments (Razorpay) with built-in test-mode mock fallbacks for local sandbox testing.

---

## 🧠 AI & Visual Diagnostic Modules

Integrated Gemini AI vision analysis for auto-categorizing breakdown photos, predicting component failure curves, and computing optimal mechanic assignment scores.

---

## 🗺 Google Maps & Live GPS Tracking

Provides dynamic map renders, route polyline computations, and interactive mechanic marker movement using Google Maps JavaScript API and Socket.IO position broadcasts.

---

## ⚡ Socket.IO Real-Time Engine

Enables two-way communication between drivers and mechanics for live status updates (`request_created`, `request_accepted`, `location_update`, `chat_message`).

---

## 📊 Admin Console & SuperAdmin Portal

Comprehensive dashboards providing operational metrics, user control, complaint resolution, multi-tenant subscription tiers, and system audit logs.

---

## 🔮 Future Scope

- Native iOS & Android companion applications (React Native / Flutter).
- IoT OBD-II scanner integration for real-time telemetry streaming.
- Offline-first progressive web app (PWA) sync capabilities.

---

## 🖼 Screenshots

*(Add screenshots of your Customer Dashboard, Live Tracking, Mechanic Portal, and Admin Analytics here)*

---

## 👤 Author & Acknowledgments

- **Developer**: FixMyRide Development Team
- **Program**: Internship Final Release Submission
- **Contact**: `support@fixmyride.com`

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
