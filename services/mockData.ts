import { Service, ServiceCategory, User, UserRole } from '../types';

export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Laptop Screen Replacement',
    category: ServiceCategory.REPAIR,
    description: 'Replacement of broken or malfunctioning laptop screens. Compatible with all major brands.',
    basePrice: 2500,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=1',
    remoteAvailable: false,
  },
  {
    id: 's2',
    title: 'Windows/Mac OS Installation',
    category: ServiceCategory.SOFTWARE,
    description: 'Clean installation of operating system with driver setup and basic software package.',
    basePrice: 800,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=2',
    remoteAvailable: true,
  },
  {
    id: 's3',
    title: 'Office Network Setup',
    category: ServiceCategory.NETWORKING,
    description: 'Setup of routers, switches, LAN cabling, and Wi-Fi configuration for small offices.',
    basePrice: 1500,
    isHourly: true,
    image: 'https://picsum.photos/400/300?random=3',
    remoteAvailable: false,
  },
  {
    id: 's4',
    title: 'Data Recovery Service',
    category: ServiceCategory.REPAIR,
    description: 'Advanced data recovery from crashed hard drives or accidental deletion.',
    basePrice: 4000,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=4',
    remoteAvailable: true, // Via remote desktop for software issues
  },
  {
    id: 's5',
    title: 'CCTV Installation',
    category: ServiceCategory.CCTV,
    description: 'Installation and configuration of security cameras and DVR/NVR systems.',
    basePrice: 1200, // Per camera approx
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=5',
    remoteAvailable: false,
  },
  {
    id: 's6',
    title: 'Cloud Server Deployment',
    category: ServiceCategory.CLOUD,
    description: 'AWS/Azure/GCP instance setup, security hardening, and deployment.',
    basePrice: 3000,
    isHourly: true,
    image: 'https://picsum.photos/400/300?random=6',
    remoteAvailable: true,
  },
];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: UserRole.CUSTOMER,
    location: 'Delhi, India',
    walletBalance: 0,
    avatar: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: 't1',
    name: 'Amit Verma',
    email: 'amit.tech@example.com',
    role: UserRole.TECHNICIAN,
    skills: [ServiceCategory.REPAIR, ServiceCategory.SOFTWARE],
    rating: 4.8,
    isVerified: true,
    location: 'Noida, UP',
    walletBalance: 15000,
    avatar: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: 't2',
    name: 'Suresh Tech',
    email: 'suresh@example.com',
    role: UserRole.TECHNICIAN,
    skills: [ServiceCategory.NETWORKING, ServiceCategory.CCTV],
    rating: 4.5,
    isVerified: true,
    location: 'Gurgaon, Haryana',
    walletBalance: 8500,
    avatar: 'https://picsum.photos/100/100?random=12'
  },
  {
    id: 'a1',
    name: 'Super Admin',
    email: 'admin@itsewa.com',
    role: UserRole.ADMIN,
    avatar: 'https://picsum.photos/100/100?random=13'
  }
];