export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  image: string;
  date: string;
  author: string;
  commentsCount: number;
  comments: Comment[];
  content: string;
  readTime: string;
  category: string;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: 'SUV' | 'Sedan' | 'Sports' | 'Luxury';
  image: string;
  pricePerDay: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Gasoline' | 'Electric' | 'Hybrid' | 'Diesel';
  seats: number;
  rating: number;
  description: string;
}

export interface Booking {
  id: string;
  carId: string;
  carName: string;
  carImage: string;
  carPrice: number;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate: string;
  pickupTime: string;
  userName: string;
  userEmail: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  totalPrice: number;
  createdAt: string;
}
