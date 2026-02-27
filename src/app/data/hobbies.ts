export interface Hobby {
  id: string;
  name: string;
  emoji: string;
  description: string;
  memberCount: number;
  gradient: string;
  category: 'creative' | 'fitness' | 'tech' | 'social' | 'academic';
  trending?: boolean;
}

export const hobbies: Hobby[] = [
  {
    id: 'crocheting',
    name: 'Crocheting',
    emoji: '🧶',
    description: 'Create beautiful handmade items with yarn',
    memberCount: 234,
    gradient: 'from-pink-400 via-rose-400 to-pink-500',
    category: 'creative',
    trending: true,
  },
  {
    id: 'photography',
    name: 'Photography',
    emoji: '📸',
    description: 'Capture moments and master the art of photography',
    memberCount: 892,
    gradient: 'from-blue-400 via-cyan-400 to-teal-500',
    category: 'creative',
    trending: true,
  },
  {
    id: 'gaming',
    name: 'Gaming',
    emoji: '🎮',
    description: 'Connect with fellow gamers and explore new worlds',
    memberCount: 1247,
    gradient: 'from-purple-400 via-violet-500 to-purple-600',
    category: 'tech',
  },
  {
    id: 'music',
    name: 'Music',
    emoji: '🎵',
    description: 'Share your love for music and discover new artists',
    memberCount: 756,
    gradient: 'from-indigo-400 via-purple-400 to-pink-500',
    category: 'creative',
  },
  {
    id: 'dance',
    name: 'Dance',
    emoji: '💃',
    description: 'Express yourself through movement and rhythm',
    memberCount: 523,
    gradient: 'from-orange-400 via-red-400 to-pink-500',
    category: 'fitness',
    trending: true,
  },
  {
    id: 'fitness',
    name: 'Fitness',
    emoji: '💪',
    description: 'Stay healthy and achieve your fitness goals together',
    memberCount: 1034,
    gradient: 'from-green-400 via-emerald-500 to-teal-500',
    category: 'fitness',
  },
  {
    id: 'reading',
    name: 'Reading',
    emoji: '📚',
    description: 'Discuss books and share recommendations',
    memberCount: 687,
    gradient: 'from-amber-400 via-orange-400 to-amber-500',
    category: 'academic',
  },
  {
    id: 'art',
    name: 'Art & Drawing',
    emoji: '🎨',
    description: 'Create and share your artistic masterpieces',
    memberCount: 445,
    gradient: 'from-red-400 via-pink-400 to-purple-500',
    category: 'creative',
  },
  {
    id: 'cooking',
    name: 'Cooking',
    emoji: '🍳',
    description: 'Share recipes and culinary adventures',
    memberCount: 612,
    gradient: 'from-yellow-400 via-orange-400 to-red-500',
    category: 'social',
  },
  {
    id: 'coding',
    name: 'Coding',
    emoji: '💻',
    description: 'Build projects and learn programming together',
    memberCount: 934,
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    category: 'tech',
  },
  {
    id: 'yoga',
    name: 'Yoga & Meditation',
    emoji: '🧘',
    description: 'Find inner peace and practice mindfulness',
    memberCount: 378,
    gradient: 'from-teal-400 via-green-400 to-emerald-500',
    category: 'fitness',
  },
  {
    id: 'film',
    name: 'Film & Cinema',
    emoji: '🎬',
    description: 'Discuss movies and create cinematic content',
    memberCount: 521,
    gradient: 'from-slate-400 via-gray-500 to-zinc-600',
    category: 'creative',
  },
];

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  media?: {
    type: 'image' | 'video';
    url: string;
  };
  timestamp: Date;
  likes: number;
  comments: Comment[];
  tags?: string[];
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: Date;
  reactions?: { emoji: string; count: number; userReacted?: boolean }[];
}

export interface HobbyEvent {
  id: string;
  hobbyId: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  organizer: string;
  attendees: number;
  maxAttendees?: number;
  imageUrl?: string;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  major: string;
  year: string;
  bio: string;
  hobbies: string[];
  joinedDate: Date;
  online?: boolean;
}
