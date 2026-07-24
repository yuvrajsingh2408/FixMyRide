# FixMyRide Production Deployment & Setup Manual

This document provides a comprehensive step-by-step deployment guide for publishing the **FixMyRide Platform** for production submission.

---

## 1. MongoDB Atlas Setup (Database Tier)

1. Sign in to your [MongoDB Atlas Console](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster (e.g. M0 Free Tier or Dedicated Cluster).
3. Under **Database Access**, create a database user (e.g., `fixmyride_admin`) with read/write permissions.
4. Under **Network Access**, click **Add IP Address** and add `0.0.0.0/0` (or Render outbound IPs) to allow secure cloud connectivity.
5. In **Database -> Connect -> Drivers**, copy your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.mongodb.net/fixmyride_prod?retryWrites=true&w=majority
   ```

---

## 2. Cloudinary Setup (Media & File Storage Tier)

1. Register/Sign in to your [Cloudinary Dashboard](https://cloudinary.com).
2. Copy your **Cloud Name**, **API Key**, and **API Secret** from the main dashboard overview.
3. Configure these environment variables in your backend server:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

---

## 3. Render Deployment (Backend API & Socket.IO Tier)

1. Sign in to [Render Console](https://dashboard.render.com).
2. Click **New +** -> **Blueprint** or **Web Service**.
   - If using **Blueprint**, connect your repository. Render automatically reads `render.yaml`.
   - If setting up manually as a **Web Service**:
     - **Name**: `fixmyride-backend`
     - **Environment**: Node
     - **Build Command**: `npm install && cd backend && npm install`
     - **Start Command**: `cd backend && node server.js`
3. Configure the following **Environment Variables** in Render:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `MONGODB_URI`: `<Your MongoDB Atlas Connection String>`
   - `JWT_SECRET`: `<Generate a random 64-char string>`
   - `JWT_ACCESS_EXPIRATION`: `15m`
   - `JWT_REFRESH_EXPIRATION`: `7d`
   - `FRONTEND_URL`: `https://<your-vercel-app-name>.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`: `<Cloudinary Cloud Name>`
   - `CLOUDINARY_API_KEY`: `<Cloudinary API Key>`
   - `CLOUDINARY_API_SECRET`: `<Cloudinary API Secret>`
   - `STRIPE_SECRET_KEY`: `sk_test_...`
   - `RAZORPAY_KEY_ID`: `rzp_test_...`
   - `RAZORPAY_KEY_SECRET`: `rzp_secret_...`

4. Deploy the service and verify `/health` returns `200 OK`.

---

## 4. Vercel Deployment (Frontend Web Application Tier)

1. Sign in to [Vercel Console](https://vercel.com).
2. Click **Add New** -> **Project** and import your FixMyRide GitHub repository.
3. Vercel will automatically detect `Vite` framework settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Configure **Environment Variables** in Vercel:
   - `VITE_API_URL`: `https://<your-render-backend-name>.onrender.com/api`
   - `VITE_SOCKET_URL`: `https://<your-render-backend-name>.onrender.com`
   - `VITE_GOOGLE_MAPS_API_KEY`: `<Your Google Maps API Key>`
5. Click **Deploy**.
6. The `vercel.json` file handles single-page application route rewrites and security header policies automatically.

---

## 5. Verification Checklist

After deployment, test the active production setup:
- [x] Access `https://<your-vercel-app-name>.vercel.app`
- [x] Verify API connectivity (`/api/v1/auth/login`)
- [x] Test Registration & User Authentication
- [x] Test Real-time Socket.IO Connection (Live Tracking / Chat)
- [x] Test Image Uploads (Cloudinary Integration)
- [x] Check Health Check endpoint (`https://<your-render-backend-name>.onrender.com/health`)
