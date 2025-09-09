export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  joinedDate: Date;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  createdAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  members: number;
  imageUrl?: string;
  createdBy: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
}

export interface Token {
  id: string;
  name: string;
  symbol: string;
  balance: number;
  price: number;
  change24h: number;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive';
  amount: number;
  token: string;
  address: string;
  timestamp: Date;
}
