import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardSkeleton } from '../components/common/Skeleton';

// Layouts (Loaded statically to maintain instant shell wrapper mounting)
import PublicLayout from '../layouts/PublicLayout';
import CustomerLayout from '../layouts/CustomerLayout';
import MechanicLayout from '../layouts/MechanicLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthLayout from '../layouts/AuthLayout';

// Public Pages (Lazy Loaded)
const Home = React.lazy(() => import('../pages/public/Home'));
const About = React.lazy(() => import('../pages/public/About'));
const Services = React.lazy(() => import('../pages/public/Services'));
const FAQ = React.lazy(() => import('../pages/public/FAQ'));
const Contact = React.lazy(() => import('../pages/public/Contact'));

// New SaaS Landing Pages
const PublicLandingLayout = React.lazy(() => import('../landing/layouts/PublicLandingLayout'));
const LandingHome = React.lazy(() => import('../landing/pages/Home'));
const LandingBlog = React.lazy(() => import('../landing/pages/Blog'));
const LandingMarketingPages = React.lazy(() => import('../landing/pages/MarketingPages'));

// Auth Pages (Lazy Loaded)
const Login = React.lazy(() => import('../pages/public/Login'));
const Signup = React.lazy(() => import('../pages/public/Signup'));
const ForgotPassword = React.lazy(() => import('../pages/public/ForgotPassword'));
const ResetPassword = React.lazy(() => import('../pages/public/ResetPassword'));
const VerifyEmail = React.lazy(() => import('../pages/public/VerifyEmail'));
const AccountCreated = React.lazy(() => import('../pages/public/AccountCreated'));

// Customer Pages (Lazy Loaded)
const CustomerDashboard = React.lazy(() => import('../pages/customer/Dashboard'));
const MyVehicles = React.lazy(() => import('../pages/customer/MyVehicles'));
const AddVehicle = React.lazy(() => import('../pages/customer/AddVehicle'));
const RequestAssistance = React.lazy(() => import('../pages/customer/RequestAssistance'));
const NearbyMechanics = React.lazy(() => import('../pages/customer/NearbyMechanics'));
const BookingSummary = React.lazy(() => import('../pages/customer/BookingSummary'));
const LiveTracking = React.lazy(() => import('../pages/customer/LiveTracking'));
const ServiceHistory = React.lazy(() => import('../pages/customer/ServiceHistory'));
const CustomerProfile = React.lazy(() => import('../pages/customer/Profile'));
const NotificationsPage = React.lazy(() => import('../pages/customer/Notifications'));
const SettingsPage = React.lazy(() => import('../pages/customer/Settings'));
const CustomerChat = React.lazy(() => import('../pages/customer/Chat'));
const HelpCenter = React.lazy(() => import('../pages/customer/HelpCenter'));
const FleetDashboard = React.lazy(() => import('../pages/customer/FleetDashboard'));
const LoyaltyHub = React.lazy(() => import('../pages/customer/LoyaltyHub'));

// Mechanic Pages (Lazy Loaded)
const MechanicDashboard = React.lazy(() => import('../pages/mechanic/Dashboard'));
const IncomingRequests = React.lazy(() => import('../pages/mechanic/IncomingRequests'));
const ActiveJobs = React.lazy(() => import('../pages/mechanic/ActiveJobs'));
const Earnings = React.lazy(() => import('../pages/mechanic/Earnings'));
const JobHistory = React.lazy(() => import('../pages/mechanic/JobHistory'));
const Reviews = React.lazy(() => import('../pages/mechanic/Reviews'));
const Availability = React.lazy(() => import('../pages/mechanic/Availability'));
const Notifications = React.lazy(() => import('../pages/mechanic/Notifications'));
const Chat = React.lazy(() => import('../pages/mechanic/Chat'));
const Profile = React.lazy(() => import('../pages/mechanic/Profile'));
const Settings = React.lazy(() => import('../pages/mechanic/Settings'));

// Admin Pages (Lazy Loaded)
const AdminDashboard = React.lazy(() => import('../pages/admin/Dashboard'));
const Users = React.lazy(() => import('../pages/admin/Users'));
const Mechanics = React.lazy(() => import('../pages/admin/Mechanics'));
const Reports = React.lazy(() => import('../pages/admin/Reports'));
const ServiceRequests = React.lazy(() => import('../pages/admin/ServiceRequests'));
const Complaints = React.lazy(() => import('../pages/admin/Complaints'));
const Analytics = React.lazy(() => import('../pages/admin/Analytics'));
const AdminNotifications = React.lazy(() => import('../pages/admin/Notifications'));
const AdminChat = React.lazy(() => import('../pages/admin/Chat'));
const AdminSettings = React.lazy(() => import('../pages/admin/Settings'));
const AdminProfile = React.lazy(() => import('../pages/admin/Profile'));
const SuperAdminPortal = React.lazy(() => import('../pages/admin/SuperAdminPortal'));
const AiBusinessAnalytics = React.lazy(() => import('../pages/admin/AiBusinessAnalytics'));
const TenantConsole = React.lazy(() => import('../pages/admin/TenantConsole'));
const AiWorkflowAndBiPanel = React.lazy(() => import('../pages/admin/AiWorkflowAndBiPanel'));
const SecurityAndDevPortal = React.lazy(() => import('../pages/admin/SecurityAndDevPortal'));

// Generic loading fallback component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-orange-500"></div>
    <span className="text-sm font-semibold tracking-wider text-slate-400">FixMyRide Console Initializing...</span>
  </div>
);

/**
 * AppRoutes defines the global routing structure for the application.
 * Utilizes code-splitting and skeleton loaders for performance.
 */
const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public Landing Website Routes */}
        <Route element={<PublicLandingLayout />}>
          <Route path="/" element={<LandingHome />} />
          <Route path="/about" element={<LandingMarketingPages />} />
          <Route path="/features" element={<LandingMarketingPages />} />
          <Route path="/services" element={<LandingMarketingPages />} />
          <Route path="/pricing" element={<LandingMarketingPages />} />
          <Route path="/how-it-works" element={<LandingMarketingPages />} />
          <Route path="/become-mechanic" element={<LandingMarketingPages />} />
          <Route path="/contact" element={<LandingMarketingPages />} />
          <Route path="/careers" element={<LandingMarketingPages />} />
          <Route path="/press-kit" element={<LandingMarketingPages />} />
          <Route path="/api-docs" element={<LandingMarketingPages />} />
          <Route path="/changelog" element={<LandingMarketingPages />} />
          <Route path="/status" element={<LandingMarketingPages />} />
          <Route path="/privacy" element={<LandingMarketingPages />} />
          <Route path="/terms" element={<LandingMarketingPages />} />
          <Route path="/refund" element={<LandingMarketingPages />} />
          <Route path="/cookies" element={<LandingMarketingPages />} />
          <Route path="/blog" element={<LandingBlog />} />
        </Route>

        {/* Auth Layout Routing */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/account-created" element={<AccountCreated />} />
        </Route>

        {/* Customer Portal Routes */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<Navigate to="/customer/dashboard" replace />} />
          <Route path="dashboard" element={
            <Suspense fallback={<DashboardSkeleton />}><CustomerDashboard /></Suspense>
          } />
          <Route path="vehicles" element={<MyVehicles />} />
          <Route path="vehicles/add" element={<AddVehicle />} />
          <Route path="vehicles/edit/:id" element={<AddVehicle />} />
          <Route path="request" element={<RequestAssistance />} />
          <Route path="mechanics" element={<NearbyMechanics />} />
          <Route path="booking-summary" element={<BookingSummary />} />
          <Route path="tracking" element={<LiveTracking />} />
          <Route path="history" element={<ServiceHistory />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="chat" element={<CustomerChat />} />
          <Route path="help" element={<HelpCenter />} />
          <Route path="fleet" element={<FleetDashboard />} />
          <Route path="loyalty" element={<LoyaltyHub />} />
        </Route>

        {/* Mechanic Workspace Routes */}
        <Route path="/mechanic" element={<MechanicLayout />}>
          <Route index element={<Navigate to="/mechanic/dashboard" replace />} />
          <Route path="dashboard" element={
            <Suspense fallback={<DashboardSkeleton />}><MechanicDashboard /></Suspense>
          } />
          <Route path="requests" element={<IncomingRequests />} />
          <Route path="jobs" element={<ActiveJobs />} />
          <Route path="earnings" element={<Earnings />} />
          <Route path="history" element={<JobHistory />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="availability" element={<Availability />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="chat" element={<Chat />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Admin Console Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={
            <Suspense fallback={<DashboardSkeleton />}><AdminDashboard /></Suspense>
          } />
          <Route path="users" element={<Users />} />
          <Route path="mechanics" element={<Mechanics />} />
          <Route path="requests" element={<ServiceRequests />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="chat" element={<AdminChat />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="superadmin" element={<SuperAdminPortal />} />
          <Route path="ai-analytics" element={<AiBusinessAnalytics />} />
          <Route path="tenants" element={<TenantConsole />} />
          <Route path="ai-automation" element={<AiWorkflowAndBiPanel />} />
          <Route path="security-portal" element={<SecurityAndDevPortal />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
