import React, { useState, useEffect, useCallback } from 'react';
import { User, UserRole, Booking, BookingStatus, Notification, Service } from './types';
import { MOCK_USERS, MOCK_SERVICES } from './services/mockData';
import { Layout } from './components/Layout';
import { CustomerView } from './views/CustomerView';
import { TechnicianView } from './views/TechnicianView';
import { AdminView } from './views/AdminView';
import { AuthView } from './views/AuthView';

// Simple simulated "Backend" Context
export const AppContext = React.createContext<{
  user: User | null;
  services: Service[];
  bookings: Booking[];
  notifications: Notification[];
  login: (role: UserRole) => void;
  logout: () => void;
  createBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  addNotification: (msg: string, type: 'info' | 'success' | 'warning' | 'error', userId?: string) => void;
}>({
  user: null,
  services: [],
  bookings: [],
  notifications: [],
  login: () => {},
  logout: () => {},
  createBooking: () => {},
  updateBookingStatus: () => {},
  addNotification: () => {},
});

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [services] = useState<Service[]>(MOCK_SERVICES);

  // Initialize with some dummy bookings for demo
  useEffect(() => {
    // Simulate fetching data
    const initialBookings: Booking[] = [
      {
        id: 'b_demo_1',
        serviceId: 's1',
        customerId: 'u1',
        technicianId: 't1',
        status: BookingStatus.IN_PROGRESS,
        date: new Date().toISOString(),
        timeSlot: '10:00 AM - 12:00 PM',
        location: { address: 'Connaught Place, New Delhi', lat: 28.6304, lng: 77.2177 },
        urgency: 'STANDARD',
        description: 'Screen flickering issue on Dell XPS.',
        totalAmount: 2625, // with 5% tax
        isRemote: false,
        timeline: [
          { status: BookingStatus.REQUESTED, timestamp: Date.now() - 86400000 },
          { status: BookingStatus.ASSIGNED, timestamp: Date.now() - 43200000 },
          { status: BookingStatus.IN_PROGRESS, timestamp: Date.now() - 3600000 },
        ],
        createdAt: Date.now() - 86400000
      }
    ] as any; // Cast for simplified mock types
    setBookings(initialBookings);
  }, []);

  const login = (role: UserRole) => {
    // Find first mock user of that role
    const mockUser = MOCK_USERS.find(u => u.role === role);
    if (mockUser) {
      setUser(mockUser);
      addNotification(`Welcome back, ${mockUser.name}!`, 'success', mockUser.id);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const addNotification = useCallback((message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info', userId?: string) => {
    const newNotif: Notification = {
      id: Date.now().toString(),
      userId: userId || (user?.id || 'unknown'),
      message,
      type,
      read: false,
      timestamp: Date.now()
    };
    setNotifications(prev => [newNotif, ...prev]);
    // Auto dismiss after 5s
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
    }, 5000);
  }, [user]);

  const createBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    addNotification('Booking request sent successfully!', 'success', newBooking.customerId);
    
    // Simulate Auto-Assignment for Urgent bookings
    if (newBooking.urgency === 'EMERGENCY' || newBooking.urgency === 'URGENT') {
      setTimeout(() => {
        // Simple mock algorithm: Assign to first tech with matching skills
        const service = services.find(s => s.id === newBooking.serviceId);
        const tech = MOCK_USERS.find(u => u.role === UserRole.TECHNICIAN && u.skills?.includes(service?.category!));
        
        if (tech) {
            updateBookingStatus(newBooking.id, BookingStatus.ASSIGNED, tech.id);
            addNotification(`Technician ${tech.name} has been auto-assigned to your urgent request.`, 'info', newBooking.customerId);
        }
      }, 3000);
    }
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus, technicianId?: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const updated = {
            ...b,
            status,
            technicianId: technicianId || b.technicianId,
            timeline: [
                ...b.timeline,
                { status, timestamp: Date.now() }
            ]
        };
        
        // Notify customer
        if (status === BookingStatus.COMPLETED) {
            // addNotification(`Booking #${b.id.slice(-4)} is completed! Please rate your technician.`, 'success', b.customerId);
        }
        return updated;
      }
      return b;
    }));
  };

  return (
    <AppContext.Provider value={{ user, services, bookings, notifications, login, logout, createBooking, updateBookingStatus, addNotification }}>
      {!user ? (
        <AuthView />
      ) : (
        <Layout>
          {user.role === UserRole.CUSTOMER && <CustomerView />}
          {user.role === UserRole.TECHNICIAN && <TechnicianView />}
          {user.role === UserRole.ADMIN && <AdminView />}
        </Layout>
      )}
    </AppContext.Provider>
  );
};

export default App;
