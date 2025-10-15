import React, { useState, useEffect, useRef } from 'react';
import { reelAPI } from '../api';
import { useAuth } from '../AuthContext';
import { Heart, MessageCircle, Send, MoreVertical, Volume2, VolumeX, CheckCircle2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Reels = () => {
  const [reels, setReels] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const videoRefs = useRef([]);

  useEffect(() => {
    fetchReels();
  }, []);

  useEffect(() => {
    // Play current video and pause others
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === currentIndex) {
          video.play().catch(console.error);
          // Track view
          if (reels[index]) {
            trackView(reels[index].id);
          }
        } else {
          video.pause();
        }
      }
    });
  }, [currentIndex, reels]);

  const fetchReels = async () => {
    try {
      const response = await reelAPI.getReels();
      setReels(response.data.reels);
    } catch (error) {
      console.error('Error fetching reels:', error);
    } finally {
      setLoading(false);
    }
  };

  const trackView = async (reelId) => {
    try {
      await reelAPI.viewReel(reelId);
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  const handleLike = async (reelId) => {
    if (!isAuthenticated) {
      toast({
        title: 'Login required',
        description: 'Please login to like reels',
        variant: 'destructive'
      });
      navigate('/login');
      return;
    }

    const reel = reels[currentIndex];
    try {
      if (reel.isLiked) {
        await reelAPI.unlikeReel(reelId);
      } else {
        await reelAPI.likeReel(reelId);
      }
      
      setReels(reels.map((r, idx) => {
        if (idx === currentIndex) {
          return {
            ...r,
            isLiked: !r.isLiked,
            likes: r.isLiked ? r.likes - 1 : r.likes + 1
          };
        }
        return r;
      }));
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;
    const itemHeight = e.target.clientHeight;
    const newIndex = Math.round(scrollTop / itemHeight);
    if (newIndex !== currentIndex && newIndex < reels.length) {
      setCurrentIndex(newIndex);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-white">Loading reels...</div>
      </div>
    );
  }

  if (reels.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center text-white">
          <p className="text-xl mb-2">No reels yet</p>
          <p className="text-gray-400">Be the first to create one!</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="h-screen overflow-y-scroll snap-y snap-mandatory bg-black scrollbar-hide"
      onScroll={handleScroll}
    >
      {reels.map((reel, index) => (
        <div 
          key={reel.id} 
          className="h-screen w-full snap-start relative flex items-center justify-center"
        >
          {/* Video */}
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={reel.video}
            className="h-full w-full object-cover"
            loop
            muted={muted}
            playsInline
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

          {/* Top Info */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center space-x-2">
              <img
                src={reel.avatar}
                alt={reel.username}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <div>
                <div className="flex items-center space-x-1">
                  <p className="text-white font-semibold text-sm">{reel.username}</p>
                  {reel.isVerified && (
                    <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500" />
                  )}
                </div>
              </div>
              {isAuthenticated && (
                <button className="ml-2 px-4 py-1 bg-white text-black text-sm font-semibold rounded-lg">
                  Follow
                </button>
              )}
            </div>
            <button className="text-white">
              <MoreVertical className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Info & Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            <div className="flex items-end justify-between">
              <div className="flex-1 mr-4">
                <p className="text-white text-sm mb-2">{reel.caption}</p>
                {reel.music && (
                  <div className="flex items-center space-x-2 text-white text-xs">
                    <span>🎵</span>
                    <span>{reel.music}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center space-y-4">
                <button 
                  onClick={() => handleLike(reel.id)}
                  className="flex flex-col items-center"
                >
                  <Heart 
                    className={`w-8 h-8 ${reel.isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
                  />
                  <span className="text-white text-xs mt-1">{reel.likes}</span>
                </button>

                <button 
                  onClick={() => !isAuthenticated && navigate('/login')}
                  className="flex flex-col items-center"
                >
                  <MessageCircle className="w-8 h-8 text-white" />
                  <span className="text-white text-xs mt-1">Comment</span>
                </button>

                <button 
                  onClick={() => !isAuthenticated && navigate('/login')}
                  className="flex flex-col items-center"
                >
                  <Send className="w-8 h-8 text-white" />
                  <span className="text-white text-xs mt-1">Share</span>
                </button>

                <button 
                  onClick={() => setMuted(!muted)}
                  className="flex flex-col items-center"
                >
                  {muted ? (
                    <VolumeX className="w-8 h-8 text-white" />
                  ) : (
                    <Volume2 className="w-8 h-8 text-white" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* View Count */}
          <div className="absolute bottom-20 right-4 text-white text-xs z-10">
            {reel.views.toLocaleString()} views
          </div>
        </div>
      ))}
    </div>
  );
};

export default Reels;