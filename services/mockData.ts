import { User, Post, Group, Message } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alice Green',
    email: 'alice@example.com',
    avatar: 'https://via.placeholder.com/100',
    bio: 'Gardening enthusiast',
    joinedDate: new Date('2023-01-01'),
  },
  {
    id: '2',
    name: 'Bob Brown',
    email: 'bob@example.com',
    avatar: 'https://via.placeholder.com/100',
    bio: 'Plant lover',
    joinedDate: new Date('2023-02-01'),
  },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    user: mockUsers[0],
    imageUrl: 'https://via.placeholder.com/300',
    caption: 'My beautiful roses are blooming!',
    likes: 10,
    comments: 5,
    createdAt: new Date(),
  },
  {
    id: '2',
    userId: '2',
    user: mockUsers[1],
    imageUrl: 'https://via.placeholder.com/300',
    caption: 'Check out my tomato plants',
    likes: 8,
    comments: 3,
    createdAt: new Date(),
  },
];

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Rose Lovers',
    description: 'A group for rose enthusiasts',
    members: 25,
    imageUrl: 'https://via.placeholder.com/100',
    createdBy: '1',
    createdAt: new Date('2023-01-01'),
  },
  {
    id: '2',
    name: 'Vegetable Gardeners',
    description: 'Share tips on growing vegetables',
    members: 30,
    imageUrl: 'https://via.placeholder.com/100',
    createdBy: '2',
    createdAt: new Date('2023-02-01'),
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: '2',
    content: 'Hi, how are your plants doing?',
    timestamp: new Date(),
  },
  {
    id: '2',
    senderId: '2',
    receiverId: '1',
    content: 'Great! Thanks for asking.',
    timestamp: new Date(),
  },
];
