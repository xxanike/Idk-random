import React from 'react';
import { mockUsers } from '../mock';
import { Heart, MessageCircle, UserPlus } from 'lucide-react';

const Notifications = () => {
  const notifications = [
    {
      id: '1',
      type: 'like',
      user: mockUsers[0],
      text: 'liked your photo',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100',
      timestamp: '2h ago'
    },
    {
      id: '2',
      type: 'follow',
      user: mockUsers[1],
      text: 'started following you',
      timestamp: '5h ago'
    },
    {
      id: '3',
      type: 'comment',
      user: mockUsers[2],
      text: 'commented: "Amazing shot! 🔥"',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=100',
      timestamp: '1d ago'
    },
    {
      id: '4',
      type: 'like',
      user: mockUsers[3],
      text: 'liked your photo',
      image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=100',
      timestamp: '2d ago'
    },
    {
      id: '5',
      type: 'follow',
      user: mockUsers[4],
      text: 'started following you',
      timestamp: '3d ago'
    }
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500 fill-red-500" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-purple-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto pt-6 px-4">
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Notifications</h2>
        </div>
        
        <div>
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3 flex-1">
                <div className="relative">
                  <img
                    src={notification.user.avatar}
                    alt={notification.user.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                    {getIcon(notification.type)}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{notification.user.username}</span>
                    {' '}
                    <span className="text-gray-700">{notification.text}</span>
                    {' '}
                    <span className="text-gray-400">{notification.timestamp}</span>
                  </p>
                </div>
                {notification.image && (
                  <img
                    src={notification.image}
                    alt="Post"
                    className="w-12 h-12 object-cover rounded"
                  />
                )}
                {notification.type === 'follow' && (
                  <button className="px-6 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-sm hover:from-purple-700 hover:to-pink-700 transition-all duration-200">
                    Follow
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;