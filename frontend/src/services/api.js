import axios from 'axios';

// Mock data
const mockProperties = [
  {
    id: '1',
    title: 'Cozy Room in City Center',
    propertyType: 'Room',
    rentPrice: 8000,
    location: 'Mumbai, Bandra',
    address: 'Bandra West, near Linking Road',
    description: 'A cozy single room in a 2BHK apartment. Suitable for working professionals.',
    contactNumber: '+91 9876543210',
    images: ['https://source.unsplash.com/random/400x300?room,interior'],
    foodOption: null,
    ownerId: 'owner1',
    ownerName: 'Rahul Sharma',
    postedDate: '2024-01-15'
  },
  {
    id: '2',
    title: '2BHK Flat with Balcony',
    propertyType: 'Flat',
    rentPrice: 25000,
    location: 'Delhi, Connaught Place',
    address: 'Connaught Place, near Central Park',
    description: 'Fully furnished 2BHK flat with modern amenities and beautiful balcony view.',
    contactNumber: '+91 9876543211',
    images: ['https://source.unsplash.com/random/400x300?apartment,modern'],
    foodOption: null,
    ownerId: 'owner2',
    ownerName: 'Priya Singh',
    postedDate: '2024-01-14'
  },
  {
    id: '3',
    title: 'PG with Food Included',
    propertyType: 'PG',
    rentPrice: 12000,
    location: 'Bangalore, Koramangala',
    address: 'Koramangala 4th Block',
    description: 'Well-maintained PG with food, laundry, and cleaning services included.',
    contactNumber: '+91 9876543212',
    images: ['https://source.unsplash.com/random/400x300?hostel,bedroom'],
    foodOption: 'with_food',
    ownerId: 'owner1',
    ownerName: 'Rahul Sharma',
    postedDate: '2024-01-13'
  },
  {
    id: '4',
    title: 'Studio Room near IT Park',
    propertyType: 'Room',
    rentPrice: 7000,
    location: 'Hyderabad, Gachibowli',
    address: 'Gachibowli, near Financial District',
    description: 'Private studio room with attached bathroom. Perfect for students.',
    contactNumber: '+91 9876543213',
    images: ['https://source.unsplash.com/random/400x300?studio,room'],
    foodOption: null,
    ownerId: 'owner3',
    ownerName: 'Amit Patel',
    postedDate: '2024-01-12'
  }
];

// Mock API calls
export const api = {
  getProperties: async (filters = {}) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = [...mockProperties];
    
    if (filters.propertyType) {
      filtered = filtered.filter(p => p.propertyType === filters.propertyType);
    }
    
    if (filters.foodOption) {
      filtered = filtered.filter(p => p.foodOption === filters.foodOption);
    }
    
    if (filters.minPrice > 0) {
      filtered = filtered.filter(p => p.rentPrice >= filters.minPrice);
    }
    
    if (filters.maxPrice < 100000) {
      filtered = filtered.filter(p => p.rentPrice <= filters.maxPrice);
    }
    
    if (filters.location) {
      filtered = filtered.filter(p => 
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    return filtered;
  },

  addProperty: async (propertyData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newProperty = {
      id: Date.now().toString(),
      ...propertyData,
      postedDate: new Date().toISOString().split('T')[0]
    };
    
    mockProperties.unshift(newProperty);
    return newProperty;
  },

  updateProperty: async (id, updates) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockProperties.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProperties[index] = { ...mockProperties[index], ...updates };
      return mockProperties[index];
    }
    throw new Error('Property not found');
  },

  deleteProperty: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockProperties.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProperties.splice(index, 1);
      return true;
    }
    throw new Error('Property not found');
  }
};

// Real API configuration (for future integration)
// export const axiosInstance = axios.create({
//   baseURL: import.meta.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api',
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });


// import axios from "axios";

// Real API configuration (for future integration)
export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});




