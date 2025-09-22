import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MessageCircle, ThumbsUp, ThumbsDown, User } from 'lucide-react';

const PostCard = ({ post, onVote }) => {
  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInSeconds = Math.floor((now - postDate) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const handleVote = async (voteType) => {
    if (onVote) {
      await onVote(post.id, voteType);
    }
  };

  return (
    <div className="glass-card rounded-xl p-6 card-hover cursor-pointer">
      <Link to={`/posts/${post.id}`} className="block">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-primary-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{post.author?.username || 'Anonymous'}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
                  {post.category?.name}
                </span>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{formatTimeAgo(post.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {post.content}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleVote('UPVOTE');
                }}
                className="flex items-center space-x-1 text-gray-500 hover:text-green-600 transition-colors duration-200"
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm">{post.upvotes || 0}</span>
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleVote('DOWNVOTE');
                }}
                className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors duration-200"
              >
                <ThumbsDown className="w-4 h-4" />
                <span className="text-sm">{post.downvotes || 0}</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-1 text-gray-500">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{post.replyCount || 0} replies</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PostCard;
