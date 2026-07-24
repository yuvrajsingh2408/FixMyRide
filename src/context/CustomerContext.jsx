import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSocket } from './SocketContext';

const CustomerContext = createContext(null);

export const CustomerProvider = ({ children }) => {
  // Pre-populated vehicles
  const [vehicles, setVehicles] = useState([
    {
      id: 'v1',
      type: 'SUV', // 'Sedan', 'SUV', 'Electric', 'Truck', 'Motorcycle'
      brand: 'Tesla',
      model: 'Model Y',
      year: 2023,
      registrationNumber: 'XY-9988-CA',
      fuelType: 'Electric',
      color: 'Pearl White',
      insuranceNumber: 'INS-889021-Y',
      lastServiceDate: '2026-05-15',
      insuranceStatus: 'Active', // 'Active', 'Expiring Soon', 'Expired'
      image: 'suv-electric'
    },
    {
      id: 'v2',
      type: 'Sedan',
      brand: 'Honda',
      model: 'Civic',
      year: 2018,
      registrationNumber: 'AA-5555-NY',
      fuelType: 'Petrol',
      color: 'Sonic Gray',
      insuranceNumber: 'INS-112349-H',
      lastServiceDate: '2026-01-10',
      insuranceStatus: 'Active',
      image: 'sedan-petrol'
    }
  ]);

  // Pre-populated service history
  const [history, setHistory] = useState([
    {
      id: 'FMR-77321',
      date: '2026-06-15',
      vehicle: 'Tesla Model Y',
      serviceType: 'Battery Jump Start',
      mechanic: 'Alex W. (Apex Towing)',
      status: 'Completed',
      amount: 120.00,
      rating: 5
    },
    {
      id: 'FMR-66109',
      date: '2026-01-10',
      vehicle: 'Honda Civic',
      serviceType: 'Flat Tyre',
      mechanic: 'Sarah L. (Mobile Mechanics)',
      status: 'Completed',
      amount: 75.00,
      rating: 4
    },
    {
      id: 'FMR-55210',
      date: '2025-11-20',
      vehicle: 'Honda Civic',
      serviceType: 'Towing',
      mechanic: 'John D. (City Towing)',
      status: 'Cancelled',
      amount: 0.00,
      rating: 0
    }
  ]);

  // Pre-populated notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      title: 'Upcoming Service Reminder',
      message: 'Your Honda Civic (AA-5555-NY) is due for general service in 12 days.',
      category: 'Reminders', // 'Booking', 'Offers', 'Service Updates', 'Reminders'
      read: false,
      date: '2 hours ago'
    },
    {
      id: 'n2',
      title: 'Exclusive Offer!',
      message: 'Get 15% off on flat tyre replacement this week. Use code TYRE15.',
      category: 'Offers',
      read: false,
      date: '1 day ago'
    },
    {
      id: 'n3',
      title: 'Subscription Active',
      message: 'Premium tier roadside coverage renewed successfully.',
      category: 'Service Updates',
      read: true,
      date: '1 week ago'
    }
  ]);

  // Profile data
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@gmail.com',
    phone: '+1 (555) 902-1234',
    secondaryEmail: 'john.work@outlook.com',
    avatar: 'JD',
    membership: 'Premium Member',
    address: '128 Ocean Drive, Miami, FL',
    billingAddress: '128 Ocean Drive, Miami, FL',
    emergencyContactName: 'Jane Doe',
    emergencyContactRelationship: 'Spouse',
    emergencyContactPhone: '+1 (555) 890-4321'
  });

  // Settings state
  const [settings, setSettings] = useState({
    theme: 'light',
    language: 'English',
    notifications: {
      email: true,
      push: true,
      sms: false
    },
    privacy: {
      profileVisible: true,
      locationSharing: true
    }
  });

  // Active assistance booking states
  const [activeBooking, setActiveBooking] = useState(null);
  
  // Track status timeline step changes
  // Timeline: 'Request Sent' -> 'Accepted' -> 'Mechanic On The Way' -> 'Arrived' -> 'Service Started' -> 'Service Completed'
  const statuses = [
    'Request Sent',
    'Accepted',
    'Mechanic On The Way',
    'Arrived',
    'Service Started',
    'Service Completed'
  ];

  // Activities timeline list for Dashboard Overview
  const [activities, setActivities] = useState([
    { id: 'act-1', text: 'Service rating of 5★ submitted for booking FMR-77321', date: '2026-06-15' },
    { id: 'act-2', text: 'Tesla Model Y registered successfully in FixMyRide Garage', date: '2026-05-15' },
    { id: 'act-3', text: 'Emergency flat tyre dispatch service completed', date: '2026-01-10' }
  ]);

  // Theme preference handler
  useEffect(() => {
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const { socket } = useSocket();

  // Socket.IO event listeners
  useEffect(() => {
    if (!socket) return;

    socket.on('bookingUpdated', (updatedBooking) => {
      console.log('Socket received bookingUpdated:', updatedBooking);
      setActiveBooking(prev => {
        if (!prev || prev.id !== updatedBooking.id) return prev;
        return {
          ...prev,
          status: updatedBooking.status,
          mechanic: updatedBooking.mechanic ? {
            name: updatedBooking.mechanic.name || 'Responder',
            rating: updatedBooking.mechanic.rating || 5.0,
            experience: updatedBooking.mechanic.experience || '5 years',
            distance: updatedBooking.mechanic.distance || '2 km',
            charges: updatedBooking.mechanic.charges || 45,
            eta: updatedBooking.eta || 12,
            phone: updatedBooking.mechanic.phone || '+1 (555) 345-0987',
            avatar: (updatedBooking.mechanic.name || 'R').split(' ').map(n => n[0]).join('')
          } : prev.mechanic,
          eta: updatedBooking.eta || prev.eta
        };
      });

      const newNotif = {
        id: `notif-${Date.now()}`,
        title: `Booking Update: ${updatedBooking.status}`,
        message: `Your booking status has changed to: ${updatedBooking.status}.`,
        category: 'Booking',
        read: false,
        date: 'Just now'
      };
      setNotifications(prev => [newNotif, ...prev]);

      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          text: `Booking ${updatedBooking.id} status changed to ${updatedBooking.status}`,
          date: new Date().toISOString().split('T')[0]
        },
        ...prev
      ]);
    });

    socket.on('location_update', (locationData) => {
      console.log('Socket received location_update:', locationData);
      setActiveBooking(prev => {
        if (!prev) return null;
        return {
          ...prev,
          eta: locationData.eta,
          distance: locationData.distance,
          routeProgress: locationData.routeProgress,
          latitude: locationData.lat,
          longitude: locationData.lng
        };
      });
    });

    socket.on('notification_received', (notif) => {
      setNotifications(prev => [
        {
          id: notif.id || `notif-${Date.now()}`,
          title: notif.title,
          message: notif.message,
          category: notif.category || 'Service Updates',
          read: notif.read || false,
          date: notif.date || 'Just now'
        },
        ...prev
      ]);
    });

    return () => {
      socket.off('bookingUpdated');
      socket.off('location_update');
      socket.off('notification_received');
    };
  }, [socket]);

  // Vehicle actions
  const addVehicle = (newVehicle) => {
    const v = {
      ...newVehicle,
      id: `v-${Date.now()}`,
      lastServiceDate: newVehicle.lastServiceDate || 'Not Serviced Yet',
      insuranceStatus: newVehicle.insuranceStatus || 'Active',
      image: newVehicle.type.toLowerCase() === 'sedan' ? 'sedan-petrol' : 'suv-electric'
    };
    setVehicles(prev => [...prev, v]);
    setActivities(prev => [
      { id: `act-${Date.now()}`, text: `Registered new vehicle: ${v.brand} ${v.model}`, date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };

  const updateVehicle = (id, updatedFields) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...updatedFields } : v));
    const target = vehicles.find(v => v.id === id);
    setActivities(prev => [
      { id: `act-${Date.now()}`, text: `Updated details for ${target ? target.brand : 'vehicle'}`, date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };

  const deleteVehicle = (id) => {
    const target = vehicles.find(v => v.id === id);
    setVehicles(prev => prev.filter(v => v.id !== id));
    if (target) {
      setActivities(prev => [
        { id: `act-${Date.now()}`, text: `Removed vehicle: ${target.brand} ${target.model} from garage`, date: new Date().toISOString().split('T')[0] },
        ...prev
      ]);
    }
  };

  // Booking actions
  const createRequest = (requestDetails) => {
    const id = `FMR-${Math.floor(10000 + Math.random() * 90000)}`;
    const costMock = {
      'Breakdown Repair': 150,
      'Towing': 200,
      'Flat Tyre': 80,
      'Battery Jump Start': 90,
      'Fuel Delivery': 60,
      'Lockout Assistance': 100
    }[requestDetails.breakdownType] || 120;

    const newBooking = {
      id,
      ...requestDetails,
      status: 'Request Sent',
      mechanic: null,
      estimatedCost: costMock,
      eta: 15,
      createdAt: new Date().toISOString()
    };

    setActiveBooking(newBooking);

    if (socket) {
      socket.emit('newBooking', newBooking);
    }
  };

  const selectMechanic = (mechanic) => {
    setActiveBooking(prev => {
      if (!prev) return null;
      const updated = {
        ...prev,
        status: 'Accepted',
        mechanic: {
          name: mechanic.name,
          rating: mechanic.rating,
          experience: mechanic.experience,
          distance: mechanic.distance,
          charges: mechanic.serviceCharges,
          eta: mechanic.eta,
          phone: '+1 (555) 345-0987',
          avatar: mechanic.name.split(' ').map(n => n[0]).join('')
        },
        eta: parseInt(mechanic.eta) || 12
      };

      if (socket) {
        socket.emit('bookingAccepted', { bookingId: prev.id, mechanicId: mechanic.id });
        socket.emit('bookingUpdated', updated);
      }

      return updated;
    });

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Mechanic Booked!',
        message: `${mechanic.name} is preparing to respond to your breakdown request.`,
        category: 'Booking',
        read: false,
        date: 'Just now'
      },
      ...prev
    ]);
  };

  const cancelBooking = () => {
    if (!activeBooking) return;
    const cancelledId = activeBooking.id;

    if (socket) {
      socket.emit('bookingUpdated', {
        ...activeBooking,
        status: 'Cancelled'
      });
    }

    setHistory(prev => [
      {
        id: activeBooking.id,
        date: new Date().toISOString().split('T')[0],
        vehicle: vehicles.find(v => v.id === activeBooking.vehicleId)?.brand + ' ' + vehicles.find(v => v.id === activeBooking.vehicleId)?.model || 'Vehicle',
        serviceType: activeBooking.breakdownType,
        mechanic: activeBooking.mechanic ? activeBooking.mechanic.name : 'Unassigned',
        status: 'Cancelled',
        amount: 0.00,
        rating: 0
      },
      ...prev
    ]);

    setActiveBooking(null);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Booking Cancelled',
        message: `Your request ${cancelledId} was successfully cancelled.`,
        category: 'Booking',
        read: false,
        date: 'Just now'
      },
      ...prev
    ]);

    setActivities(prev => [
      { id: `act-${Date.now()}`, text: `Assistance request ${cancelledId} was cancelled`, date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };

  const completeBooking = (rating) => {
    if (!activeBooking) return;

    if (socket) {
      socket.emit('bookingUpdated', {
        ...activeBooking,
        status: 'Service Completed'
      });
      socket.emit('reviewAdded', {
        bookingId: activeBooking.id,
        rating: rating || 5,
        comment: 'Completed roadside assistance review'
      });
    }

    setHistory(prev => [
      {
        id: activeBooking.id,
        date: new Date().toISOString().split('T')[0],
        vehicle: vehicles.find(v => v.id === activeBooking.vehicleId)?.brand + ' ' + vehicles.find(v => v.id === activeBooking.vehicleId)?.model || 'Vehicle',
        serviceType: activeBooking.breakdownType,
        mechanic: activeBooking.mechanic ? activeBooking.mechanic.name : 'Unknown Mechanic',
        status: 'Completed',
        amount: activeBooking.estimatedCost,
        rating: rating || 5
      },
      ...prev
    ]);

    setActiveBooking(null);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Feedback Submitted',
        message: `Thank you for rating our service! Your feedback has been stored.`,
        category: 'Service Updates',
        read: false,
        date: 'Just now'
      },
      ...prev
    ]);

    setActivities(prev => [
      { id: `act-${Date.now()}`, text: `Service rating of ${rating || 5}★ submitted for booking ${activeBooking.id}`, date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };


  // Notification actions
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Profile actions
  const updateProfile = (updatedProfile) => {
    setProfile(prev => ({ ...prev, ...updatedProfile }));
    setActivities(prev => [
      { id: `act-${Date.now()}`, text: 'Updated personal profile details', date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };

  return (
    <CustomerContext.Provider value={{
      vehicles,
      history,
      notifications,
      profile,
      settings,
      activeBooking,
      activities,
      statuses,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      createRequest,
      selectMechanic,
      cancelBooking,
      completeBooking,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      updateProfile,
      setSettings
    }}>
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomer = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomer must be used within a CustomerProvider');
  }
  return context;
};
