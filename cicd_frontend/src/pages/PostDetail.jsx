import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { API_ENDPOINTS } from '../config/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  ArrowLeft, 
  Clock, 
  MessageCircle, 
  ThumbsUp, 
  ThumbsDown, 
  User, 
  Send,
  Reply
} from 'lucide-react';
import { toast } from 'react-toastify';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [replyContent, setReplyContent] = useState('');
  const [submittingReply, setSubmittingReply] = useState(false);
  
  const { data: post, loading: postLoading, error: postError } = useApi(API_ENDPOINTS.POST_BY_ID(id));
  const { data: replies, loading: repliesLoading, error: repliesError } = useApi(API_ENDPOINTS.POST_REPLIES(id));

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
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_ENDPOINTS.POSTS}/${id}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ voteType }),
      });

      if (!response.ok) {
        throw new Error('Failed to vote');
      }

      // Refresh the page to show updated vote counts
      window.location.reload();
    } catch (error) {
      toast.error('Failed to vote. Please try again.');
      console.error('Error voting:', error);
    }
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setSubmittingReply(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_ENDPOINTS.POST_REPLIES(id), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ content: replyContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit reply');
      }

      toast.success('Reply posted successfully!');
      setReplyContent('');
      // Refresh the page to show the new reply
      window.location.reload();
    } catch (error) {
      toast.error('Failed to post reply. Please try again.');
      console.error('Error posting reply:', error);
    } finally {
      setSubmittingReply(false);
    }
  };

  if (postLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (postError || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h2>
          <p className="text-gray-600 mb-4">The post you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/home')}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Main Post */}
        <div className="glass-card rounded-xl p-8 mb-8">
          {/* Post Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{post.author?.username || 'Anonymous'}</p>
                <div className="flex items-center space-x-3 text-sm text-gray-500">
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

          {/* Post Content */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
            </div>
          </div>

          {/* Post Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleVote('UPVOTE')}
                  className="flex items-center space-x-1 text-gray-500 hover:text-green-600 transition-colors duration-200"
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span className="font-medium">{post.upvotes || 0}</span>
                </button>
                <button
                  onClick={() => handleVote('DOWNVOTE')}
                  className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors duration-200"
                >
                  <ThumbsDown className="w-5 h-5" />
                  <span className="font-medium">{post.downvotes || 0}</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-1 text-gray-500">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{replies?.length || 0} replies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reply Form */}
        <div className="glass-card rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add a Reply</h3>
          <form onSubmit={handleReplySubmit}>
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Share your thoughts..."
              className="w-full h-24 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              required
            />
            <div className="flex justify-end mt-4">
              <button
                type="submit"
                disabled={submittingReply || !replyContent.trim()}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submittingReply ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Posting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Reply</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Replies */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <Reply className="w-5 h-5" />
            <span>Replies ({replies?.length || 0})</span>
          </h3>

          {repliesLoading ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner />
            </div>
          ) : repliesError ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Failed to load replies</p>
            </div>
          ) : replies && replies.length > 0 ? (
            <div className="space-y-4">
              {replies.map((reply) => (
                <div key={reply.id} className="glass-card rounded-lg p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <p className="font-medium text-gray-900">{reply.author?.username || 'Anonymous'}</p>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{formatTimeAgo(reply.createdAt)}</span>
                        </div>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{reply.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No replies yet. Be the first to reply!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
