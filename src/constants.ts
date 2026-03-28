import { Car, Testimonial } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Camry SE',
    year: 2021,
    price: 24900,
    mileage: 32000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Pristine condition, single owner, fully loaded with safety features.'
  },
  {
    id: '2',
    make: 'Honda',
    model: 'Civic Sport',
    year: 2022,
    price: 26500,
    mileage: 15000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Modern styling, excellent fuel economy, and sporty handling.'
  },
  {
    id: '3',
    make: 'Ford',
    model: 'F-150 Lariat',
    year: 2020,
    price: 42000,
    mileage: 45000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1542362567-b055002b91f4?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Powerful performance, premium interior, and ready for work or play.'
  },
  {
    id: '4',
    make: 'BMW',
    model: '3 Series 330i',
    year: 2019,
    price: 31500,
    mileage: 38000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Ultimate driving machine with luxury features and dynamic performance.'
  },
  {
    id: '5',
    make: 'Chevrolet',
    model: 'Equinox LT',
    year: 2021,
    price: 22800,
    mileage: 28000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Versatile SUV with plenty of room and modern technology.'
  },
  {
    id: '6',
    make: 'Nissan',
    model: 'Altima SV',
    year: 2020,
    price: 19500,
    mileage: 42000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1594070319944-7c0c63146b7d?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Comfortable ride, spacious interior, and great value.'
  },
  {
    id: '7',
    make: 'Mercedes-Benz',
    model: 'C-Class C 300',
    year: 2022,
    price: 45000,
    mileage: 12000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Luxury sedan with advanced tech and elegant design.'
  },
  {
    id: '8',
    make: 'Jeep',
    model: 'Wrangler Unlimited',
    year: 2021,
    price: 38500,
    mileage: 25000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Iconic off-road capability with modern comforts.'
  },
  {
    id: '9',
    make: 'Tesla',
    model: 'Model 3 Long Range',
    year: 2023,
    price: 41000,
    mileage: 8000,
    transmission: 'Automatic',
    fuelType: 'Electric',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'All-electric performance with impressive range and autopilot features.'
  },
  {
    id: '10',
    make: 'Lexus',
    model: 'RX 350',
    year: 2020,
    price: 39900,
    mileage: 30000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Premium midsize SUV offering a smooth ride and luxurious interior.'
  },
  {
    id: '11',
    make: 'Audi',
    model: 'Q5 Premium Plus',
    year: 2021,
    price: 43500,
    mileage: 22000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Sophisticated design, advanced technology, and confident performance.'
  },
  {
    id: '12',
    make: 'Subaru',
    model: 'Outback Limited',
    year: 2022,
    price: 32000,
    mileage: 18000,
    transmission: 'CVT',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1534489320286-90f951a80894?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Rugged capability meets refined comfort with standard all-wheel drive.'
  },
  {
    id: '13',
    make: 'Porsche',
    model: 'Macan S',
    year: 2019,
    price: 52000,
    mileage: 35000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1503376712341-ea1c340775fa?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'Sports car performance in a versatile compact SUV package.'
  },
  {
    id: '14',
    make: 'Hyundai',
    model: 'Palisade Calligraphy',
    year: 2023,
    price: 48500,
    mileage: 12000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1629897048514-3dd74142b2fd?auto=format&fit=crop&w=800&q=80',
    featured: false,
    description: 'Luxurious three-row SUV with premium features and spacious interior.'
  },
  {
    id: '15',
    make: 'Volkswagen',
    model: 'Golf GTI',
    year: 2021,
    price: 28900,
    mileage: 26000,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80',
    featured: true,
    description: 'The iconic hot hatch offering thrilling performance and everyday practicality.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael Johnson',
    rating: 5,
    text: 'Great experience buying my first car here. The team was helpful and the financing was quick!',
    date: 'March 15, 2026'
  },
  {
    id: '2',
    name: 'Sarah Williams',
    rating: 5,
    text: 'Found exactly what I was looking for at a fair price. Highly recommend M USA Auto Sales.',
    date: 'February 28, 2026'
  },
  {
    id: '3',
    name: 'David Brown',
    rating: 4,
    text: 'Excellent service and a wide selection of vehicles. Very happy with my purchase.',
    date: 'January 10, 2026'
  }
];

export const COMPANY_INFO = {
  name: 'MUSA Auto Sales',
  locations: [
    {
      name: 'MUSA Auto Sales',
      address: '3145 N Beach St, Fort Worth, TX 76111',
      phone: '(817) 222-1289',
    },
    {
      name: 'MUSA Motor Co',
      address: '4415 NE 28th St, Haltom City, TX 76117',
      phone: '(817) 222-9334',
    }
  ],
  email: 'info@musaautosales.com',
  hours: {
    mon_fri: '10:00 AM - 6:00 PM',
    sat: '10:00 AM - 4:00 PM',
    sun: 'Closed'
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com'
  },
  logo: 'https://www.musaautosales.com/uploads/dynamic_areas/sV38HIlXzd3xyD3YALPj/54/logo-header.png'
};
