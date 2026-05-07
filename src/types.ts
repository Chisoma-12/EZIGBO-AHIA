export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  videoUrl?: string; // For TikTok feed
  category: string;
  seller: {
    id: string;
    name: string;
    avatar: string;
    location: string;
    rating: number;
  };
  weight?: string;
  stock: number;
  trending?: boolean;
  hot?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  walletBalance: number;
  location: string;
  role: 'buyer' | 'seller';
}

export interface CartItem extends Product {
  quantity: number;
}
