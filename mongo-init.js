db = db.getSiblingDB('itsewa');

db.createUser({
  user: "app_user",
  pwd: "app_password",
  roles: [{ role: "readWrite", db: "itsewa" }],
});

db.createCollection('users');
db.createCollection('services');
db.createCollection('bookings');

// Seed Services
db.services.insertMany([
  {
    title: 'Laptop Screen Replacement',
    category: 'Hardware Repair',
    description: 'Replacement of broken or malfunctioning laptop screens. Compatible with all major brands.',
    basePrice: 2500,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=1',
    remoteAvailable: false,
  },
  {
    title: 'Windows/Mac OS Installation',
    category: 'Software & OS',
    description: 'Clean installation of operating system with driver setup and basic software package.',
    basePrice: 800,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=2',
    remoteAvailable: true,
  },
  {
    title: 'Office Network Setup',
    category: 'Networking',
    description: 'Setup of routers, switches, LAN cabling, and Wi-Fi configuration for small offices.',
    basePrice: 1500,
    isHourly: true,
    image: 'https://picsum.photos/400/300?random=3',
    remoteAvailable: false,
  },
  {
    title: 'Data Recovery Service',
    category: 'Hardware Repair',
    description: 'Advanced data recovery from crashed hard drives or accidental deletion.',
    basePrice: 4000,
    isHourly: false,
    image: 'https://picsum.photos/400/300?random=4',
    remoteAvailable: true,
  }
]);

// Seed Users
db.users.insertMany([
  {
    name: 'Admin User',
    email: 'admin@itsewa.com',
    passwordHash: '$2b$10$abcdefg...', // Mock hash
    role: 'ADMIN',
    createdAt: new Date()
  },
  {
    name: 'Amit Verma',
    email: 'amit.tech@example.com',
    role: 'TECHNICIAN',
    skills: ['Hardware Repair', 'Software & OS'],
    rating: 4.8,
    isVerified: true,
    location: 'Noida, UP',
    walletBalance: 15000,
    createdAt: new Date()
  }
]);
