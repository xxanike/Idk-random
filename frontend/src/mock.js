export const mockUsers = [
  {
    id: '1',
    username: 'alex_photos',
    fullName: 'Alex Anderson',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: '📸 Travel & Photography | 🌍 Exploring the world',
    followers: 12500,
    following: 450,
    posts: 234,
    isFollowing: true
  },
  {
    id: '2',
    username: 'sarah_creates',
    fullName: 'Sarah Wilson',
    avatar: 'https://i.pravatar.cc/150?img=45',
    bio: '🎨 Digital Artist | Creating magic',
    followers: 8900,
    following: 320,
    posts: 189,
    isFollowing: false
  },
  {
    id: '3',
    username: 'mike_adventures',
    fullName: 'Mike Johnson',
    avatar: 'https://i.pravatar.cc/150?img=33',
    bio: '🏔️ Adventure seeker | Mountain lover',
    followers: 15200,
    following: 890,
    posts: 456,
    isFollowing: true
  },
  {
    id: '4',
    username: 'emma_lifestyle',
    fullName: 'Emma Davis',
    avatar: 'https://i.pravatar.cc/150?img=47',
    bio: '✨ Lifestyle & Fashion | NYC',
    followers: 25000,
    following: 1200,
    posts: 678,
    isFollowing: false
  },
  {
    id: '5',
    username: 'john_fitness',
    fullName: 'John Smith',
    avatar: 'https://i.pravatar.cc/150?img=60',
    bio: '💪 Fitness Coach | Transformation specialist',
    followers: 18700,
    following: 540,
    posts: 890,
    isFollowing: true
  }
];

export const mockStories = [
  { id: '1', userId: '1', username: 'alex_photos', avatar: 'https://i.pravatar.cc/150?img=12', hasStory: true },
  { id: '2', userId: '2', username: 'sarah_creates', avatar: 'https://i.pravatar.cc/150?img=45', hasStory: true },
  { id: '3', userId: '3', username: 'mike_adventures', avatar: 'https://i.pravatar.cc/150?img=33', hasStory: true },
  { id: '4', userId: '4', username: 'emma_lifestyle', avatar: 'https://i.pravatar.cc/150?img=47', hasStory: true },
  { id: '5', userId: '5', username: 'john_fitness', avatar: 'https://i.pravatar.cc/150?img=60', hasStory: true }
];

export const mockPosts = [
  {
    id: '1',
    userId: '1',
    username: 'alex_photos',
    avatar: 'https://i.pravatar.cc/150?img=12',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    caption: 'Chasing sunsets in the mountains 🌄',
    likes: 1234,
    isLiked: false,
    isSaved: false,
    comments: [
      { id: '1', userId: '2', username: 'sarah_creates', text: 'Stunning view! 😍', avatar: 'https://i.pravatar.cc/150?img=45' },
      { id: '2', userId: '3', username: 'mike_adventures', text: 'Which mountain is this?', avatar: 'https://i.pravatar.cc/150?img=33' }
    ],
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    userId: '2',
    username: 'sarah_creates',
    avatar: 'https://i.pravatar.cc/150?img=45',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600',
    caption: 'New artwork finished! What do you think? 🎨✨',
    likes: 2456,
    isLiked: true,
    isSaved: false,
    comments: [
      { id: '3', userId: '1', username: 'alex_photos', text: 'Love the colors!', avatar: 'https://i.pravatar.cc/150?img=12' }
    ],
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    userId: '3',
    username: 'mike_adventures',
    avatar: 'https://i.pravatar.cc/150?img=33',
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600',
    caption: 'Summit reached! 🏔️ Best feeling ever',
    likes: 3891,
    isLiked: true,
    isSaved: true,
    comments: [
      { id: '4', userId: '4', username: 'emma_lifestyle', text: 'Incredible! Stay safe up there', avatar: 'https://i.pravatar.cc/150?img=47' },
      { id: '5', userId: '5', username: 'john_fitness', text: 'Beast mode! 💪', avatar: 'https://i.pravatar.cc/150?img=60' }
    ],
    timestamp: '1 day ago'
  },
  {
    id: '4',
    userId: '4',
    username: 'emma_lifestyle',
    avatar: 'https://i.pravatar.cc/150?img=47',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600',
    caption: 'OOTD 💫 Loving this new collection',
    likes: 5678,
    isLiked: false,
    isSaved: false,
    comments: [
      { id: '6', userId: '2', username: 'sarah_creates', text: 'You look amazing! 😍', avatar: 'https://i.pravatar.cc/150?img=45' }
    ],
    timestamp: '2 days ago'
  },
  {
    id: '5',
    userId: '5',
    username: 'john_fitness',
    avatar: 'https://i.pravatar.cc/150?img=60',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
    caption: 'Leg day complete! 💪 No pain, no gain',
    likes: 4321,
    isLiked: true,
    isSaved: false,
    comments: [
      { id: '7', userId: '3', username: 'mike_adventures', text: 'Keep grinding bro!', avatar: 'https://i.pravatar.cc/150?img=33' }
    ],
    timestamp: '3 days ago'
  }
];

export const mockExplorePosts = [
  { id: 'e1', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400', likes: 1234 },
  { id: 'e2', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', likes: 2345 },
  { id: 'e3', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400', likes: 3456 },
  { id: 'e4', image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400', likes: 4567 },
  { id: 'e5', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400', likes: 5678 },
  { id: 'e6', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400', likes: 6789 },
  { id: 'e7', image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?w=400', likes: 7890 },
  { id: 'e8', image: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400', likes: 8901 },
  { id: 'e9', image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400', likes: 9012 },
  { id: 'e10', image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400', likes: 1023 },
  { id: 'e11', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400', likes: 2134 },
  { id: 'e12', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', likes: 3245 }
];

export const mockMessages = [
  {
    id: '1',
    userId: '2',
    username: 'sarah_creates',
    avatar: 'https://i.pravatar.cc/150?img=45',
    lastMessage: 'Thanks for the feedback! 😊',
    timestamp: '2m ago',
    unread: 2
  },
  {
    id: '2',
    userId: '3',
    username: 'mike_adventures',
    avatar: 'https://i.pravatar.cc/150?img=33',
    lastMessage: 'When are we going for that hike?',
    timestamp: '1h ago',
    unread: 0
  },
  {
    id: '3',
    userId: '4',
    username: 'emma_lifestyle',
    avatar: 'https://i.pravatar.cc/150?img=47',
    lastMessage: 'Check out my new post!',
    timestamp: '3h ago',
    unread: 1
  },
  {
    id: '4',
    userId: '5',
    username: 'john_fitness',
    avatar: 'https://i.pravatar.cc/150?img=60',
    lastMessage: 'Great workout today! 💪',
    timestamp: '1d ago',
    unread: 0
  }
];

export const mockConversation = [
  {
    id: '1',
    senderId: '2',
    text: 'Hey! Thanks for liking my post!',
    timestamp: '10:30 AM'
  },
  {
    id: '2',
    senderId: 'me',
    text: 'Of course! Your artwork is amazing',
    timestamp: '10:32 AM'
  },
  {
    id: '3',
    senderId: '2',
    text: 'Thanks for the feedback! 😊',
    timestamp: '10:35 AM'
  }
];

export const currentUser = {
  id: 'me',
  username: 'you_username',
  fullName: 'Your Name',
  avatar: 'https://i.pravatar.cc/150?img=68',
  bio: '✨ Living my best life | Content creator',
  followers: 1234,
  following: 567,
  posts: 89
};