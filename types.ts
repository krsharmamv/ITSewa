export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  TECHNICIAN = 'TECHNICIAN',
  ADMIN = 'ADMIN',
}

export enum ServiceCategory {
  REPAIR = 'Hardware Repair',
  NETWORKING = 'Networking',
  SOFTWARE = 'Software & OS',
  CLOUD = 'Cloud Services',
  CCTV = 'CCTV & Security',
}

export enum BookingStatus {
  REQUESTED = 'REQUESTED',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  DISPUTED = 'DISPUTED',
}

export enum Urgency {
  STANDARD = 'STANDARD',
  URGENT = 'URGENT', // +20% fee
  EMERGENCY = 'EMERGENCY', // +50% fee
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location?: string;
  skills?: ServiceCategory[]; // For technicians
  rating?: number; // For technicians
  walletBalance?: number;
  isVerified?: boolean;
}

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  basePrice: number; // In INR
  isHourly: boolean;
  image: string;
  remoteAvailable: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  customerId: string;
  technicianId?: string;
  status: BookingStatus;
  date: string; // ISO date
  timeSlot: string;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  urgency: Urgency;
  description: string;
  totalAmount: number;
  isRemote: boolean;
  timeline: {
    status: BookingStatus;
    timestamp: number;
    note?: string;
  }[];
  createdAt: number;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: number;
}
