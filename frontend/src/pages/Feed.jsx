import React, { useState, useEffect } from 'react';
import Stories from '../components/Stories';
import Post from '../components/Post';
import { postAPI, userAPI } from '../api';
import { useAuth } from '../AuthContext';
import { useToast } from '../hooks/use-toast';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchFeed();
    fetchSuggestions();
  }, []);

  const fetchFeed = async () => {
    try {
      const response = await postAPI.getFeed();
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching feed:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestions = async () => {
    try {
      const response = await userAPI.getSuggestions();
      setSuggestions(response.data.users);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  const handleLike = async (postId) => {
    const post = posts.find(p => p.id === postId);
    try {
      if (post.isLiked) {
        await postAPI.unlikePost(postId);
      } else {
        await postAPI.likePost(postId);
      }
      
      setPosts(posts.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            isLiked: !p.isLiked,
            likes: p.isLiked ? p.likes - 1 : p.likes + 1
          };
        }
        return p;
      }));
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleSave = async (postId) => {
    const post = posts.find(p => p.id === postId);
    try {
      if (post.isSaved) {
        await postAPI.unsavePost(postId);
      } else {
        await postAPI.savePost(postId);
      }
      
      setPosts(posts.map(p => {
        if (p.id === postId) {
          toast({
            title: p.isSaved ? 'Removed from saved' : 'Post saved',
            description: p.isSaved ? 'Post removed from your saved collection' : 'Post added to your saved collection'
          });
          return { ...p, isSaved: !p.isSaved };
        }
        return p;
      }));
    } catch (error) {
      console.error('Error toggling save:', error);
    }
  };

  const handleComment = async (postId, commentText) => {
    try {
      const response = await postAPI.createComment(postId, commentText);
      setPosts(posts.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [...p.comments, response.data]
          };
        }
        return p;
      }));
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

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
              src={user?.avatar || 'https://i.pravatar.cc/150?img=68'}
              alt="Your profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-sm">{user?.username || 'you_username'}</p>
              <p className="text-xs text-gray-500">{user?.fullName || 'Your Name'}</p>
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
            {suggestions.slice(0, 5).map(suggestedUser => (
              <div key={suggestedUser.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={suggestedUser.avatar}
                    alt={suggestedUser.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{suggestedUser.username}</p>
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