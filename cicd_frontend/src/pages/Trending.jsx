import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { API_ENDPOINTS } from '../config/api';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { TrendingUp, Flame, BarChart3 } from 'lucide-react';

const Trending = () => {
  const { data: posts, loading, error } = useApi(API_ENDPOINTS.TRENDING_POSTS);

  const handleVote = async (postId, voteType) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_ENDPOINTS.POSTS}/${postId}/vote`, {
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

      // Refresh the posts data
      window.location.reload();
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Trending Posts</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Trending Posts</h1>
              <p className="text-gray-600">The most popular posts right now</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="glass-card rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Posts</p>
                  <p className="text-xl font-bold text-gray-900">
                    {Array.isArray(posts?.content) ? posts.content.length : Array.isArray(posts) ? posts.length : 0}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="glass-card rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Votes</p>
                  <p className="text-xl font-bold text-gray-900">
                    {Array.isArray(posts?.content) 
                      ? posts.content.reduce((sum, post) => sum + (post.upvotes || 0) + (post.downvotes || 0), 0)
                      : Array.isArray(posts)
                      ? posts.reduce((sum, post) => sum + (post.upvotes || 0) + (post.downvotes || 0), 0)
                      : 0}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="glass-card rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Top Score</p>
                  <p className="text-xl font-bold text-gray-900">
                    {Array.isArray(posts?.content) && posts.content.length > 0 
                      ? Math.max(...posts.content.map(p => (p.upvotes || 0) - (p.downvotes || 0)))
                      : Array.isArray(posts) && posts.length > 0
                      ? Math.max(...posts.map(p => (p.upvotes || 0) - (p.downvotes || 0)))
                      : 0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        {((Array.isArray(posts?.content) && posts.content.length > 0) || (Array.isArray(posts) && posts.length > 0)) ? (
          <div className="space-y-6">
            {(posts?.content || posts)?.map((post, index) => (
              <div key={post.id} className="relative">
                {/* Trending Badge */}
                {index < 3 && (
                  <div className={`absolute -top-2 -left-2 z-10 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                  }`}>
                    {index + 1}
                  </div>
                )}
                
                <PostCard
                  post={post}
                  onVote={handleVote}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Trending Posts Yet</h3>
            <p className="text-gray-600 mb-6">
              Posts need votes and engagement to appear in trending. Start the conversation!
            </p>
            <button
              onClick={() => window.location.href = '/create-post'}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Create Post</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trending;
