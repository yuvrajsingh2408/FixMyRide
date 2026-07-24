import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSocket } from './SocketContext';

const AdminContext = createContext(null);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  // Admin credentials profile info
  const [profile, setProfile] = useState({
    name: 'SysAdmin Manager',
    email: 'admin@fixmyride.com',
    avatar: 'AD',
    role: 'Super Administrator',
    logs: [
      { time: '10 mins ago', action: 'Approved mechanic certificate for Robert Miller' },
      { time: '1 hour ago', action: 'Updated Twilio API configurations' },
      { time: '4 hours ago', action: 'Suspended user account USR-1002 (David Beckham)' }
    ]
  });

  // User accounts records database
  const [users, setUsers] = useState([
    { id: 'USR-1002', name: 'David Beckham', email: 'david.beckham@gmail.com', mobile: '+1 (555) 881-2200', vehiclesCount: 2, totalRequests: 4, status: 'Active' },
    { id: 'USR-1003', name: 'Sarah Connor', email: 'sarah.connor@honda.com', mobile: '+1 (555) 771-3312', vehiclesCount: 1, totalRequests: 2, status: 'Active' },
    { id: 'USR-1004', name: 'John Doe', email: 'john.doe@gmail.com', mobile: '+1 (555) 998- CA99', vehiclesCount: 3, totalRequests: 6, status: 'Suspended' },
    { id: 'USR-1005', name: 'Bruce Wayne', email: 'bruce.wayne@waynecorp.com', mobile: '+1 (555) 911-3000', vehiclesCount: 4, totalRequests: 8, status: 'Active' }
  ]);

  // Mechanic specialist roster database
  const [mechanics, setMechanics] = useState([
    { id: 'MEC-2090', name: 'Robert Miller', email: 'robert.miller@gmail.com', company: 'Miller Towing & Repairs', experience: '8 years', rating: 4.8, jobsCount: 32, earnings: 2840.00, documents: ['ASE_Master_Towing.pdf', 'Business_Permit.pdf'], verificationStatus: 'Pending Verification' },
    { id: 'MEC-2091', name: 'Mike Kowalski', email: 'mike.kowalski@gmail.com', company: 'Mike’s Fleet Rescue', experience: '12 years', rating: 4.9, jobsCount: 45, earnings: 4820.00, documents: ['ASE_Master_Mechanic.pdf', 'Driver_ID.pdf'], verificationStatus: 'Verified' },
    { id: 'MEC-2092', name: 'Jessica Davis', email: 'jessica.davis@apex.com', company: 'Apex Mobile Mechanics', experience: '6 years', rating: 4.5, jobsCount: 18, earnings: 1450.00, documents: ['EV_Safety_Certification.pdf'], verificationStatus: 'Verified' },
    { id: 'MEC-2093', name: 'David Wilson', email: 'david.wilson@garage.com', company: 'Wilson & Sons Garage', experience: '15 years', rating: 4.2, jobsCount: 28, earnings: 2600.00, documents: ['Heavy_Duty_Towing.pdf'], verificationStatus: 'Suspended' }
  ]);

  // Live service requests
  const [serviceRequests, setServiceRequests] = useState([
    { id: 'FMR-5521', customer: 'Robert Pattinson', mechanic: 'Mike Kowalski', service: 'Flat Tyre Replacement', status: 'Active', eta: '12 mins', amount: 120.00 },
    { id: 'FMR-8902', customer: 'Clark Kent', mechanic: 'David Wilson', service: 'Heavy Towing (18 miles)', status: 'Pending Assignment', eta: 'Calculating', amount: 130.00 },
    { id: 'FMR-9081', customer: 'Diana Prince', mechanic: 'Jessica Davis', service: 'Battery Replacement', status: 'Completed', eta: 'Arrived', amount: 165.00 },
    { id: 'FMR-2212', customer: 'Barry Allen', mechanic: 'Mike Kowalski', service: 'Fuel Delivery', status: 'Cancelled', eta: '-', amount: 60.00 }
  ]);

  // Complaints / Support Tickets
  const [complaints, setComplaints] = useState([
    { id: 'CMP-8890', customer: 'Sarah Connor', mechanic: 'Mike Kowalski', issueType: 'Arrival Delay', priority: 'High', status: 'Under Review' },
    { id: 'CMP-9011', customer: 'Clark Kent', mechanic: 'David Wilson', issueType: 'Billing Dispute', priority: 'Medium', status: 'Pending Review' },
    { id: 'CMP-7712', customer: 'John Doe', mechanic: 'Jessica Davis', issueType: 'App Glitch', priority: 'Low', status: 'Resolved' }
  ]);

  // Notifications alerts
  const [notifications, setNotifications] = useState([
    { id: 'n1', category: 'System', title: 'Database CPU Spike', message: 'Database query load has spiked above 92% threshold.', date: '5 mins ago', read: false },
    { id: 'n2', category: 'Booking', title: 'New Registration Proof', message: 'Mechanic Robert Miller uploaded new ASE certificates for verification check.', date: '30 mins ago', read: false },
    { id: 'n3', category: 'Reminder', title: 'Daily Backup Completed', message: 'Automated platform data backups completed successfully to AWS S3.', date: '4 hours ago', read: true }
  ]);

  // Enterprise platform settings
  const [platformSettings, setPlatformSettings] = useState({
    general: { siteName: 'FixMyRide Enterprise Portal', supportEmail: 'ops@fixmyride.com', maintenanceMode: false },
    branding: { primaryColor: '#f97316', fontType: 'Outfit', logoUrl: '' },
    email: { host: 'smtp.postmarkapp.com', port: '587', secure: true },
    sms: { twilioSid: 'AC980281928a', twilioToken: '••••••••••••••••' },
    apiKeys: [
      { name: 'Google Maps Elevation API', key: 'AIzaSyAx88029192bbbb', status: 'Active' },
      { name: 'Stripe Payment Intents Gateway', key: 'sk_test_51N980182aa', status: 'Active' },
      { name: 'Twilio SMS Dispatch Service', key: 'auth_token_twilio_9281', status: 'Revoked' }
    ],
    backups: { frequency: 'Daily', destination: 'Amazon S3 Bucket', compression: true }
  });

  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on('bookingUpdated', (booking) => {
      console.log('Admin socket received bookingUpdated:', booking);
      setServiceRequests(prev => {
        const idx = prev.findIndex(r => r.id === booking.id);
        const mapped = {
          id: booking.id,
          customer: booking.customerName || 'Customer',
          mechanic: booking.mechanic ? (booking.mechanic.name || booking.mechanic) : 'Unassigned',
          service: booking.breakdownType || 'Service',
          status: booking.status === 'Completed' || booking.status === 'Service Completed' ? 'Completed' : (booking.status === 'Cancelled' ? 'Cancelled' : 'Active'),
          eta: booking.eta ? booking.eta + ' mins' : 'Calculating',
          amount: booking.totalAmount || booking.estimatedCost || 120.00
        };

        if (idx > -1) {
          const copy = [...prev];
          copy[idx] = mapped;
          return copy;
        }
        return [mapped, ...prev];
      });
    });

    socket.on('complaintCreated_received', (complaint) => {
      setComplaints(prev => [
        {
          id: complaint.id || `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
          customer: complaint.customerName || 'Customer',
          mechanic: complaint.mechanicName || 'Mechanic',
          issueType: complaint.category || 'General',
          priority: complaint.priority || 'Medium',
          status: 'Pending Review'
        },
        ...prev
      ]);
    });

    socket.on('presence_update', (presence) => {
      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          category: 'System',
          title: 'User Presence Update',
          message: `${presence.name} (${presence.role}) is now ${presence.status}.`,
          date: 'Just now',
          read: false
        },
        ...prev
      ]);
    });

    socket.on('notification_received', (notif) => {
      setNotifications(prev => [
        {
          id: notif.id || `notif-${Date.now()}`,
          category: notif.category || 'System',
          title: notif.title,
          message: notif.message,
          date: 'Just now',
          read: false
        },
        ...prev
      ]);
    });

    return () => {
      socket.off('bookingUpdated');
      socket.off('complaintCreated_received');
      socket.off('presence_update');
      socket.off('notification_received');
    };
  }, [socket]);

  // User Actions
  const suspendUser = (userId) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
  };

  const deleteUser = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const editUser = (userId, updatedFields) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updatedFields } : u))
    );
  };

  // Mechanic Actions
  const verifyMechanic = (mecId) => {
    setMechanics((prev) =>
      prev.map((m) => (m.id === mecId ? { ...m, verificationStatus: 'Verified' } : m))
    );
    // Append notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'System',
        title: 'Mechanic Verified',
        message: `Specialist account MEC ID ${mecId} approved and verified.`,
        date: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const rejectMechanic = (mecId) => {
    setMechanics((prev) =>
      prev.map((m) => (m.id === mecId ? { ...m, verificationStatus: 'Verification Rejected' } : m))
    );
  };

  const suspendMechanic = (mecId) => {
    setMechanics((prev) =>
      prev.map((m) => (m.id === mecId ? { ...m, verificationStatus: m.verificationStatus === 'Verified' ? 'Suspended' : 'Verified' } : m))
    );
  };

  // Live Service Request Actions
  const assignMechanic = (reqId, mecName) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, mechanic: mecName, status: 'Active', eta: '15 mins' } : r))
    );
  };

  const cancelRequest = (reqId) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Cancelled', eta: '-' } : r))
    );
  };

  const resolveRequest = (reqId) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Completed', eta: 'Arrived' } : r))
    );
  };

  // Complaint actions
  const resolveComplaint = (cmpId) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === cmpId ? { ...c, status: 'Resolved' } : c))
    );
  };

  const escalateComplaint = (cmpId) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === cmpId ? { ...c, status: 'Escalated', priority: 'High' } : c))
    );
  };

  const closeComplaint = (cmpId) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === cmpId ? { ...c, status: 'Closed' } : c))
    );
  };

  // Notification handlers
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AdminContext.Provider
      value={{
        profile,
        setProfile,
        users,
        suspendUser,
        deleteUser,
        editUser,
        mechanics,
        verifyMechanic,
        rejectMechanic,
        suspendMechanic,
        serviceRequests,
        assignMechanic,
        cancelRequest,
        resolveRequest,
        complaints,
        resolveComplaint,
        escalateComplaint,
        closeComplaint,
        notifications,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        platformSettings,
        setPlatformSettings
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
