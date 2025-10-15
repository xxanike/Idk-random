import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile, CheckCircle2 } from 'lucide-react';

const Post = ({ post, onLike, onSave, onComment }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = () => {
    onLike(post.id);
  };

  const handleSave = () => {
    onSave(post.id);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(post.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.avatar}
            alt={post.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center space-x-1">
              <p className="font-semibold text-sm">{post.username}</p>
              {post.isVerified && (
                <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500" />
              )}
            </div>
            <p className="text-xs text-gray-500">{post.timestamp}</p>
          </div>
        </div>
        <button className="text-gray-700 hover:text-gray-900">
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Post Image */}
      <div className="w-full aspect-square bg-gray-100">
        <img
          src={post.image}
          alt="Post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className="hover:text-gray-500 transition-colors duration-200"
            >
              <Heart
                className={`w-7 h-7 ${post.isLiked ? 'fill-red-500 text-red-500' : ''}`}
              />
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className="hover:text-gray-500 transition-colors duration-200"
            >
              <MessageCircle className="w-7 h-7" />
            </button>
            <button className="hover:text-gray-500 transition-colors duration-200">
              <Send className="w-7 h-7" />
            </button>
          </div>
          <button
            onClick={handleSave}
            className="hover:text-gray-500 transition-colors duration-200"
          >
            <Bookmark
              className={`w-6 h-6 ${post.isSaved ? 'fill-gray-900' : ''}`}
            />
          </button>
        </div>

        {/* Likes */}
        <p className="font-semibold text-sm mb-2">{post.likes.toLocaleString()} likes</p>

        {/* Caption */}
        <div className="mb-2">
          <div className="flex items-center space-x-1">
            <span className="font-semibold text-sm">{post.username}</span>
            {post.isVerified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
            )}
          </div>
          <span className="text-sm">{post.caption}</span>
        </div>

        {/* View Comments */}
        {post.comments.length > 0 && !showComments && (
          <button
            onClick={() => setShowComments(true)}
            className="text-gray-500 text-sm mb-2 hover:text-gray-700"
          >
            View all {post.comments.length} comments
          </button>
        )}

        {/* Comments Section */}
        {showComments && (
          <div className="space-y-2 mb-3">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start space-x-2">
                <img
                  src={comment.avatar}
                  alt={comment.username}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold text-sm">{comment.username}</span>
                    {comment.isVerified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                    )}
                  </div>
                  <span className="text-sm">{comment.text}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handleComment} className="flex items-center space-x-2 border-t border-gray-200 pt-3">
          <button type="button" className="text-gray-500 hover:text-gray-700">
            <Smile className="w-6 h-6" />
          </button>
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 outline-none text-sm"
          />
          {commentText.trim() && (
            <button
              type="submit"
              className="text-blue-500 font-semibold text-sm hover:text-blue-700"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Post;