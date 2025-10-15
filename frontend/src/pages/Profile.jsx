import React, { useState } from 'react';
import { mockUsers, currentUser } from '../mock';
import { Grid, Bookmark, Heart, Settings } from 'lucide-react';
import { mockPosts } from '../mock';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const user = currentUser;
  const userPosts = mockPosts.filter(post => post.username === 'you_username');

  return (
    <div className="max-w-4xl mx-auto pt-8 px-4">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-12 mb-8">
        <div className="flex-shrink-0">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-gray-100"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-4">
            <h1 className="text-2xl font-semibold">{user.username}</h1>
            <div className="flex space-x-2">
              <button className="px-6 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200">
                Edit Profile
              </button>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex justify-center md:justify-start space-x-8 mb-4">
            <div className="text-center">
              <span className="font-semibold text-lg">{user.posts}</span>
              <p className="text-gray-500 text-sm">posts</p>
            </div>
            <div className="text-center cursor-pointer">
              <span className="font-semibold text-lg">{user.followers.toLocaleString()}</span>
              <p className="text-gray-500 text-sm">followers</p>
            </div>
            <div className="text-center cursor-pointer">
              <span className="font-semibold text-lg">{user.following}</span>
              <p className="text-gray-500 text-sm">following</p>
            </div>
          </div>

          <div>
            <p className="font-semibold mb-1">{user.fullName}</p>
            <p className="text-gray-700">{user.bio}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-300">
        <div className="flex justify-center space-x-12">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex items-center space-x-2 py-3 border-t-2 transition-colors ${
              activeTab === 'posts'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Posts</span>
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex items-center space-x-2 py-3 border-t-2 transition-colors ${
              activeTab === 'saved'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Saved</span>
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="mt-8">
        {activeTab === 'posts' && (
          userPosts.length > 0 ? (
            <div className="grid grid-cols-3 gap-1 md:gap-2">
              {userPosts.map((post) => (
                <div key={post.id} className="relative aspect-square bg-gray-100 group cursor-pointer overflow-hidden">
                  <img
                    src={post.image}
                    alt="Post"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-4 text-white">
                      <div className="flex items-center space-x-1">
                        <Heart className="w-6 h-6 fill-white" />
                        <span className="font-semibold">{post.likes.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 border-4 border-gray-900 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Grid className="w-8 h-8" />
              </div>
              <p className="text-gray-500 font-semibold">No posts yet</p>
            </div>
          )
        )}

        {activeTab === 'saved' && (
          <div className="text-center py-16">
            <div className="w-16 h-16 border-4 border-gray-900 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Bookmark className="w-8 h-8" />
            </div>
            <p className="text-gray-500 font-semibold">No saved posts yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;