import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSocket } from './SocketContext';

const MechanicContext = createContext(null);

export const useMechanic = () => {
  const context = useContext(MechanicContext);
  if (!context) {
    throw new Error('useMechanic must be used within a MechanicProvider');
  }
  return context;
};

export const MechanicProvider = ({ children }) => {
  // Online/Offline status
  const [isOnline, setIsOnline] = useState(true);

  // Profile data
  const [profile, setProfile] = useState({
    name: 'Mike Kowalski',
    email: 'mike.kowalski@gmail.com',
    phone: '+1 (555) 432-1200',
    avatar: 'MK',
    experience: '12 years professional experience',
    skills: ['Heavy Towing', 'Diesel Engines', 'Brake Systems', 'Flat Tyres', 'Battery Jump Start'],
    certifications: ['ASE Master Certified Technician', 'EV Advanced Safety Certification'],
    garageName: 'Mike’s Mobile Fleet Rescue',
    serviceCharges: { baseCallout: 85.00, towingPerMile: 2.50 }
  });

  // Availability settings
  const [availability, setAvailability] = useState({
    workingHours: '8:00 AM - 10:00 PM',
    serviceAreas: ['Downtown', 'Northside', 'West End', 'Metro Highway'],
    vehicleTypes: ['Sedans', 'SUVs', 'Light Trucks', 'Motorcycles'],
    emergencyAvailability: true
  });

  // Incoming rescue requests from dispatchers/customers
  const [incomingRequests, setIncomingRequests] = useState([
    {
      id: 'REQ-9011',
      customerName: 'David Beckham',
      vehicle: 'Mercedes Benz C-Class',
      vehicleNumber: 'LA-8802-US',
      breakdownType: 'Flat Tyre',
      distance: '1.2 miles',
      eta: '10 mins',
      serviceCharge: 85.00,
      emergencyLevel: 'Medium' // High | Medium | Low
    },
    {
      id: 'REQ-8891',
      customerName: 'Sarah Connor',
      vehicle: 'Honda CR-V',
      vehicleNumber: 'TX-4402-CA',
      breakdownType: 'Battery Jump Start',
      distance: '3.4 miles',
      eta: '18 mins',
      serviceCharge: 85.00,
      emergencyLevel: 'High'
    },
    {
      id: 'REQ-7211',
      customerName: 'John Doe',
      vehicle: 'Tesla Model Y',
      vehicleNumber: 'XY-9988-CA',
      breakdownType: 'Lockout Assistance',
      distance: '0.8 miles',
      eta: '8 mins',
      serviceCharge: 95.00,
      emergencyLevel: 'Low'
    }
  ]);

  // Active jobs listing
  const [activeJobs, setActiveJobs] = useState([
    {
      id: 'FMR-5521',
      customerName: 'Robert Pattinson',
      customerPhone: '+1 (555) 789-2234',
      vehicle: 'Tesla Model S (LA-1102-CA)',
      breakdownType: 'Flat Tyre Replacement',
      status: 'Accepted', // Accepted -> On The Way -> Arrived -> Repair Started -> Repair Completed
      eta: '12 mins',
      distance: '1.5 miles',
      serviceCharge: 120.00,
      notes: 'Car is parked near the grocery entrance. Driver has a spare tyre in trunk.'
    }
  ]);

  // Historical completed/cancelled jobs log
  const [history, setHistory] = useState([
    {
      id: 'FMR-4889',
      customer: 'Bruce Wayne',
      vehicle: 'Lamborghini Aventador',
      date: '2026-06-25',
      serviceType: 'Engine Diagnostics',
      amount: 150.00,
      rating: 5,
      status: 'Completed'
    },
    {
      id: 'FMR-2212',
      customer: 'Clark Kent',
      vehicle: 'Dodge Ram 1500',
      date: '2026-06-20',
      serviceType: 'Heavy Towing (18 miles)',
      amount: 130.00,
      rating: 4,
      status: 'Completed'
    },
    {
      id: 'FMR-1090',
      customer: 'Diana Prince',
      vehicle: 'Aston Martin DB11',
      date: '2026-06-15',
      serviceType: 'Battery Replacement',
      amount: 165.00,
      rating: 5,
      status: 'Completed'
    },
    {
      id: 'FMR-9801',
      customer: 'Barry Allen',
      vehicle: 'Chevrolet Corvette',
      date: '2026-06-10',
      serviceType: 'Fuel Delivery',
      amount: 60.00,
      rating: 3,
      status: 'Completed'
    }
  ]);

  // Earnings history aggregates
  const [earnings, setEarnings] = useState({
    today: 235.00,
    month: 4820.00,
    pending: 120.00,
    transactions: [
      { id: 'TXN-9281', bookingId: 'FMR-4889', customer: 'Bruce Wayne', date: '2026-06-25', amount: 150.00, status: 'Completed' },
      { id: 'TXN-8802', bookingId: 'FMR-2212', customer: 'Clark Kent', date: '2026-06-20', amount: 130.00, status: 'Completed' },
      { id: 'TXN-7210', bookingId: 'FMR-1090', customer: 'Diana Prince', date: '2026-06-15', amount: 165.00, status: 'Completed' },
      { id: 'TXN-6611', bookingId: 'FMR-9801', customer: 'Barry Allen', date: '2026-06-10', amount: 60.00, status: 'Completed' }
    ]
  });

  // Customer reviews
  const [reviews, setReviews] = useState([
    {
      id: 'rev-1',
      name: 'Bruce Wayne',
      rating: 5,
      comment: 'Excellent response time. Towed the vehicle safely with zero scratches.',
      date: '2026-06-25',
      serviceType: 'Engine Diagnostics',
      reply: 'Thank you for your review. Glad I could assist you!'
    },
    {
      id: 'rev-2',
      name: 'Clark Kent',
      rating: 4,
      comment: 'Professional, arrived with the correct diesel jump starter equipment.',
      date: '2026-06-20',
      serviceType: 'Battery Jump Start',
      reply: ''
    },
    {
      id: 'rev-3',
      name: 'Barry Allen',
      rating: 3,
      comment: 'Arrived somewhat late but was polite and completed fuel refilling quickly.',
      date: '2026-06-10',
      serviceType: 'Fuel Delivery',
      reply: ''
    }
  ]);

  // Notifications alerts
  const [notifications, setNotifications] = useState([
    { id: 'n1', category: 'Booking', title: 'New emergency request', message: 'A flat tyre dispatch call has been flagged 1.2 miles away.', date: '10 mins ago', read: false },
    { id: 'n2', category: 'Payment', title: 'Payout successful', message: 'Admin settled earnings from FMR-4889 to bank.', date: 'Yesterday', read: true },
    { id: 'n3', category: 'Reminder', title: 'License expiring', message: 'Please update your ASE certification docs before July 15th.', date: '2 days ago', read: false }
  ]);

  const { socket } = useSocket();

  // Socket.IO event listeners
  useEffect(() => {
    if (!socket) return;

    socket.on('newBooking_received', (booking) => {
      console.log('Socket received newBooking_received:', booking);
      setIncomingRequests(prev => {
        if (prev.some(r => r.id === booking.id)) return prev;
        return [
          {
            id: booking.id,
            customerName: booking.customerName || 'Customer',
            vehicle: booking.vehicleName || 'Vehicle',
            vehicleNumber: booking.vehicleNumber || 'XY-9988-CA',
            breakdownType: booking.breakdownType || 'Flat Tyre',
            distance: booking.distance || '1.5 miles',
            eta: booking.eta || '15 mins',
            serviceCharge: booking.estimatedCost || 85.00,
            emergencyLevel: booking.priority || 'Medium'
          },
          ...prev
        ];
      });
    });

    socket.on('cancel_request_received', ({ bookingId }) => {
      setIncomingRequests(prev => prev.filter(r => r.id !== bookingId));
    });

    socket.on('bookingUpdated', (booking) => {
      setActiveJobs(prev => prev.map(job => {
        if (job.id === booking.id) {
          return {
            ...job,
            status: booking.status
          };
        }
        return job;
      }));
    });

    socket.on('notification_received', (notif) => {
      setNotifications(prev => [
        {
          id: notif.id || `notif-${Date.now()}`,
          category: notif.category || 'Booking',
          title: notif.title,
          message: notif.message,
          date: 'Just now',
          read: false
        },
        ...prev
      ]);
    });

    return () => {
      socket.off('newBooking_received');
      socket.off('cancel_request_received');
      socket.off('bookingUpdated');
      socket.off('notification_received');
    };
  }, [socket]);

  // GPS Simulation
  useEffect(() => {
    if (!socket || activeJobs.length === 0) return;

    const interval = setInterval(() => {
      activeJobs.forEach(job => {
        if (['Accepted', 'Mechanic On The Way'].includes(job.status)) {
          const mockLat = 12.9716 + (Math.random() - 0.5) * 0.01;
          const mockLng = 77.5946 + (Math.random() - 0.5) * 0.01;

          socket.emit('mechanicLocationUpdated', {
            bookingId: job.id,
            lat: mockLat,
            lng: mockLng,
            eta: Math.max(1, parseInt(job.eta || 10) - 1) + ' mins',
            distance: Math.max(0.1, parseFloat(job.distance || 1) - 0.1).toFixed(1) + ' miles',
            routeProgress: Math.min(100, (job.routeProgress || 10) + 10)
          });
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [socket, activeJobs]);

  const acceptRequest = (req) => {
    setIncomingRequests((prev) => prev.filter((r) => r.id !== req.id));

    const newJob = {
      id: req.id.startsWith('REQ') ? req.id.replace('REQ', 'FMR') : req.id,
      customerName: req.customerName,
      customerPhone: '+1 (555) 432-8812',
      vehicle: `${req.vehicle} (${req.vehicleNumber})`,
      breakdownType: req.breakdownType,
      status: 'Accepted',
      eta: req.eta,
      distance: req.distance,
      serviceCharge: req.serviceCharge,
      notes: 'Road emergency request dispatch details. Standard diagnostics active.',
      routeProgress: 10
    };

    setActiveJobs((prev) => [newJob, ...prev]);

    if (socket) {
      socket.emit('bookingAccepted', { bookingId: newJob.id, mechanicId: profile.name });
      socket.emit('bookingUpdated', newJob);
    }

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'Booking',
        title: 'Assigned Job Active',
        message: `Accepted request for ${req.customerName}. Update dispatch steps.`,
        date: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const rejectRequest = (reqId) => {
    setIncomingRequests((prev) => prev.filter((r) => r.id !== reqId));
  };

  const updateJobStatus = (jobId, newStatus) => {
    setActiveJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          const updatedJob = { ...job, status: newStatus };
          if (socket) {
            socket.emit('bookingUpdated', updatedJob);
            if (newStatus === 'Repair Completed') {
              socket.emit('paymentReceived', { bookingId: jobId, amount: job.serviceCharge });
            }
          }
          return updatedJob;
        }
        return job;
      })
    );

    if (newStatus === 'Repair Completed') {
      const job = activeJobs.find((j) => j.id === jobId);
      if (job) {
        setTimeout(() => {
          setActiveJobs((prev) => prev.filter((j) => j.id !== jobId));

          const logItem = {
            id: job.id,
            customer: job.customerName,
            vehicle: job.vehicle,
            date: new Date().toISOString().split('T')[0],
            serviceType: job.breakdownType,
            amount: job.serviceCharge,
            rating: 0,
            status: 'Completed'
          };
          setHistory((prev) => [logItem, ...prev]);

          setEarnings((prev) => ({
            today: prev.today + job.serviceCharge,
            month: prev.month + job.serviceCharge,
            pending: Math.max(0, prev.pending - job.serviceCharge),
            transactions: [
              {
                id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
                bookingId: job.id,
                customer: job.customerName,
                date: logItem.date,
                amount: job.serviceCharge,
                status: 'Completed'
              },
              ...prev.transactions
            ]
          }));
        }, 1000);
      }
    }
  };

  const replyToReview = (revId, text) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === revId ? { ...r, reply: text } : r))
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
    <MechanicContext.Provider
      value={{
        isOnline,
        setIsOnline,
        profile,
        setProfile,
        availability,
        setAvailability,
        incomingRequests,
        setIncomingRequests,
        activeJobs,
        setActiveJobs,
        history,
        setHistory,
        earnings,
        reviews,
        notifications,
        acceptRequest,
        rejectRequest,
        updateJobStatus,
        replyToReview,
        markAsRead,
        markAllAsRead,
        deleteNotification
      }}
    >
      {children}
    </MechanicContext.Provider>
  );
};
