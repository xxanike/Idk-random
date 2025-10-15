import React, { useState, useEffect } from 'react';
import Stories from '../components/Stories';
import Post from '../components/Post';
import { postAPI, userAPI } from '../api';
import { useAuth } from '../AuthContext';
import { useToast } from '../hooks/use-toast';

const Feed = () => {
  const [posts, setPosts] = useState(mockPosts);
  const { toast } = useToast();

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleSave = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        toast({
          title: post.isSaved ? 'Removed from saved' : 'Post saved',
          description: post.isSaved ? 'Post removed from your saved collection' : 'Post added to your saved collection'
        });
        return { ...post, isSaved: !post.isSaved };
      }
      return post;
    }));
  };

  const handleComment = (postId, commentText) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: Date.now().toString(),
          userId: 'me',
          username: 'you_username',
          text: commentText,
          avatar: 'https://i.pravatar.cc/150?img=68'
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
  };

  return (
    <div className="max-w-[470px] mx-auto pt-6">
      <Stories />
      
      <div className="space-y-6">
        {posts.map(post => (
          <Post
            key={post.id}
            post={post}
            onLike={handleLike}
            onSave={handleSave}
            onComment={handleComment}
          />
        ))}
      </div>

      {/* Suggestions */}
      <div className="hidden lg:block fixed right-8 top-24 w-80">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src="https://i.pravatar.cc/150?img=68"
              alt="Your profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-sm">you_username</p>
              <p className="text-xs text-gray-500">Your Name</p>
            </div>
          </div>
          <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">Switch</button>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-500 font-semibold text-sm">Suggestions For You</p>
            <button className="text-xs font-semibold hover:text-gray-500">See All</button>
          </div>

          <div className="space-y-3">
            {mockUsers.slice(0, 5).map(user => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{user.username}</p>
                    <p className="text-xs text-gray-500">Suggested for you</p>
                  </div>
                </div>
                <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-gray-400 space-y-2">
          <div className="flex flex-wrap gap-2">
            <a href="#" className="hover:underline">About</a>
            <span>·</span>
            <a href="#" className="hover:underline">Help</a>
            <span>·</span>
            <a href="#" className="hover:underline">Press</a>
            <span>·</span>
            <a href="#" className="hover:underline">API</a>
            <span>·</span>
            <a href="#" className="hover:underline">Jobs</a>
            <span>·</span>
            <a href="#" className="hover:underline">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:underline">Terms</a>
          </div>
          <p>© 2025 Lunexa by Apex Senpai</p>
        </div>
      </div>
    </div>
  );
};

export default Feed;