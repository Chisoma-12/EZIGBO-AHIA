import { Product, User } from './types';

export const MOCK_USER: User = {
  id: 'user_1',
  name: 'Favour Chisom',
  email: 'chisom@example.com',
  avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop',
  walletBalance: 24850,
  location: 'Aba, Abia State',
  role: 'buyer'
};

export const CATEGORIES = [
  { id: 'food', name: 'Food', icon: 'Utensils' },
  { id: 'foodstuff', name: 'Foodstuff', icon: 'ShoppingBag' },
  { id: 'market-women', name: 'Market Women', icon: 'Users' },
  { id: 'dispatch', name: 'Dispatch', icon: 'Bike' },
  { id: 'more', name: 'More', icon: 'Grid' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Ofada Rice',
    price: 18000,
    description: 'Premium local rice, stone-free and high nutritional value.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-raw-white-rice-falling-into-a-bowl-34538-large.mp4',
    category: 'foodstuff',
    weight: '5kg',
    stock: 50,
    trending: true,
    seller: {
      id: 's1',
      name: 'Mama Nkechi Stores',
      avatar: 'https://i.pravatar.cc/150?u=s1',
      location: 'Ariaria Market, Aba',
      rating: 4.8
    }
  },
  {
    id: 'p2',
    name: 'Fresh Tomatoes',
    price: 2500,
    description: 'Fresh farm tomatoes, large bucket.',
    image: 'https://images.unsplash.com/photo-1582284728022-e0a71f055b0e?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-freshly-washed-tomatoes-42966-large.mp4',
    category: 'foodstuff',
    weight: '1kg',
    stock: 120,
    hot: true,
    seller: {
      id: 's2',
      name: 'Iya Ibeji Greens',
      avatar: 'https://i.pravatar.cc/150?u=s2',
      location: 'Mile 12, Lagos',
      rating: 4.9
    }
  },
  {
    id: 'p3',
    name: 'Red Palm Oil',
    price: 4000,
    description: 'Pure and natural palm oil from the heart of the East.',
    image: 'https://images.unsplash.com/photo-1614735241165-6756e1df61ab?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-oil-being-poured-into-a-transparent-bowl-34015-large.mp4',
    category: 'foodstuff',
    weight: '1L',
    stock: 80,
    seller: {
      id: 's3',
      name: 'Obinna Oils',
      avatar: 'https://i.pravatar.cc/150?u=s3',
      location: 'Owerri, Imo',
      rating: 4.7
    }
  },
  {
    id: 'p4',
    name: 'White Garri',
    price: 1500,
    description: 'Fine quality white garri, very crunchy.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-white-powder-falling-into-a-heap-34014-large.mp4',
    category: 'foodstuff',
    weight: '1kg',
    stock: 200,
    seller: {
      id: 's4',
      name: 'Aunty Mary Grains',
      avatar: 'https://i.pravatar.cc/150?u=s4',
      location: 'Umuahia, Abia',
      rating: 4.6
    }
  }
];
