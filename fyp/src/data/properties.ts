export interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: 'Home' | 'Hotel' | 'Hostel' | 'Flat';
  image: string;
  images: string[];
  amenities: string[];
  rating: number;
  owner: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
  reviews: {
    user: string;
    rating: number;
    comment: string;
    userImage: string;
  }[];
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Modern Apartment with Ocean View',
    price: 25000,
    location: 'Swat, KPK Pakistan',
    description: 'Stunning apartment with panoramic ocean views. This recently renovated unit features high-end finishes, an open floor plan, and a spacious balcony perfect for entertaining. Building amenities include a pool, fitness center, and 24-hour security.',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    type: 'Flat',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Air Conditioning', 'Balcony', 'Gym', 'Swimming Pool', 'Parking', 'Security'],
    rating: 4.8,
    owner: {
      name: 'Jane Smith',
      phone: '(555) 123-4567',
      email: 'jane.smith@example.com',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'Michael Johnson',
        rating: 5,
        comment: 'Absolutely stunning apartment with incredible views. Everything was perfect during our stay.',
        userImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'Sarah Williams',
        rating: 4.5,
        comment: 'Beautiful property in a great location. The amenities were excellent.',
        userImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  },
  {
    id: 2,
    title: 'Luxury Beachfront Villa',
    price: 50000,
    location: 'Swat, KPK Pakistan',
    description: 'Spectacular beachfront villa with direct access to a private beach. This luxurious property features high ceilings, floor-to-ceiling windows, and premium finishes throughout. Enjoy breathtaking sunsets from your expansive deck or take a dip in your infinity pool.',
    bedrooms: 4,
    bathrooms: 3.5,
    area: 3200,
    type: 'Home',
    image: 'https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1080722/pexels-photo-1080722.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Private Beach', 'Infinity Pool', 'Home Theater', 'Chef\'s Kitchen', 'Smart Home System', 'Wine Cellar'],
    rating: 4.9,
    owner: {
      name: 'Robert Chen',
      phone: '(555) 987-6543',
      email: 'robert.chen@example.com',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'Jennifer Lopez',
        rating: 5,
        comment: 'This villa exceeded all expectations. The views are unbelievable and the property is immaculate.',
        userImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'David Thompson',
        rating: 4.8,
        comment: 'Worth every penny for the incredible beach access and luxurious amenities.',
        userImage: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  },
  {
    id: 3,
    title: 'Downtown Loft with City Views',
    price: 18000,
    location: 'Swat, KPK Pakistan',
    description: 'Stylish downtown loft in the heart of the city. This industrial-chic space features exposed brick walls, high ceilings, and massive windows with spectacular city views. Walking distance to restaurants, shopping, and public transportation.',
    bedrooms: 1,
    bathrooms: 1,
    area: 950,
    type: 'Flat',
    image: 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Central AC', 'In-unit Laundry', 'Concierge', 'Roof Deck', 'Bike Storage', 'Pet Friendly'],
    rating: 4.5,
    owner: {
      name: 'Alex Johnson',
      phone: '(555) 234-5678',
      email: 'alex.johnson@example.com',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'Emily Davis',
        rating: 4.7,
        comment: 'Perfect location and gorgeous space. The views at night are amazing!',
        userImage: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'Mark Wilson',
        rating: 4.3,
        comment: 'Great loft with tons of character. A bit noisy at night but worth it for the location.',
        userImage: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  },
  {
    id: 4,
    title: 'Charming Cottage Near Lake',
    price: 12000,
    location: 'Swat, KPK Pakistan',
    description: 'Cozy cottage nestled in the woods near the shores of Lake Tahoe. This charming property features rustic details, a wood-burning fireplace, and a large deck overlooking the surrounding forest. Perfect for a peaceful getaway in any season.',
    bedrooms: 2,
    bathrooms: 1,
    area: 1000,
    type: 'Home',
    image: 'https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Fireplace', 'Deck', 'Lake Access', 'Hiking Trails', 'BBQ Grill', 'Boat Dock'],
    rating: 4.7,
    owner: {
      name: 'Maria Garcia',
      phone: '(555) 345-6789',
      email: 'maria.garcia@example.com',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'Thomas Brown',
        rating: 5,
        comment: 'The perfect lakeside retreat! We loved the cozy atmosphere and beautiful surroundings.',
        userImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'Amanda Lee',
        rating: 4.5,
        comment: 'Such a peaceful getaway. The cottage had everything we needed and was very comfortable.',
        userImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  },
  {
    id: 5,
    title: 'Luxury Hotel Suite',
    price: 6000,
    location: 'Swat, KPK Pakistan',
    description: 'Upscale hotel suite on the famous Las Vegas Strip. This luxurious accommodation features premium furnishings, a marble bathroom with jetted tub, and floor-to-ceiling windows with spectacular views of the city lights. The hotel offers world-class dining, entertainment, and casino gaming.',
    bedrooms: 1,
    bathrooms: 1,
    area: 800,
    type: 'Hotel',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/210604/pexels-photo-210604.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/189333/pexels-photo-189333.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Room Service', 'Spa', 'Pool', 'Casino', 'Fitness Center', 'Concierge'],
    rating: 4.6,
    owner: {
      name: 'Vegas Luxury Resorts',
      phone: '(555) 789-0123',
      email: 'reservations@vegasluxury.example.com',
      image: 'https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'James Miller',
        rating: 4.8,
        comment: 'Incredible luxury and service. The views of the Strip at night were amazing!',
        userImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'Jessica Taylor',
        rating: 4.5,
        comment: 'Perfect location and the suite was gorgeous. Room service was a bit slow but food was excellent.',
        userImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  },
  {
    id: 6,
    title: 'Budget-Friendly Student Hostel',
    price: 7000,
    location: 'Swat, KPK Pakistan',
    description: 'Clean and comfortable hostel accommodation perfect for students and budget travelers. Located near major universities and public transportation. Features shared dormitory rooms, a communal kitchen, and common areas for socializing and studying.',
    bedrooms: 1,
    bathrooms: 1,
    area: 200,
    type: 'Hostel',
    image: 'https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/5137664/pexels-photo-5137664.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2506990/pexels-photo-2506990.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3754594/pexels-photo-3754594.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    amenities: ['Free WiFi', 'Shared Kitchen', 'Laundry Facility', 'Bike Storage', 'Common Room', '24-Hour Security'],
    rating: 4.2,
    owner: {
      name: 'Boston Student Housing',
      phone: '(555) 456-7890',
      email: 'info@bostonstudenthousing.example.com',
      image: 'https://images.pexels.com/photos/927022/pexels-photo-927022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    reviews: [
      {
        user: 'Carlos Rodriguez',
        rating: 4.5,
        comment: 'Great value and location. Met lots of interesting people during my stay.',
        userImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        user: 'Nina Patel',
        rating: 4,
        comment: 'Clean facilities and helpful staff. The kitchen was well-equipped for cooking.',
        userImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ]
  }
];