import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useApi } from '../hooks/useApi';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/api';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Plus, Filter, TrendingUp, MessageCircle } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  
  const feedUrl = selectedCategory 
    ? API_ENDPOINTS.POSTS_BY_CATEGORY(selectedCategory)
    : user?.id 
    ? API_ENDPOINTS.POSTS + `/feed/${user.id}`
    : API_ENDPOINTS.TRENDING_POSTS;
    
  const { data: posts, loading, error } = useApi(feedUrl);
  const { data: categories } = useApi(API_ENDPOINTS.CATEGORIES);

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

  const handleCategoryFilter = (categoryId) => {
    if (categoryId === selectedCategory) {
      setSelectedCategory('');
      navigate('/home');
    } else {
      setSelectedCategory(categoryId);
      navigate(`/home?category=${categoryId}`);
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Feed</h2>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedCategory ? 'Filtered Feed' : 'Your Feed'}
                </h1>
                <p className="text-gray-600">
                  {selectedCategory 
                    ? `Posts in ${categories?.find(c => c.id === parseInt(selectedCategory))?.name}`
                    : 'Curated posts based on your interests'
                  }
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate('/trending')}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Trending</span>
                </button>
              </div>
            </div>

            {/* Posts */}
            {((Array.isArray(posts?.content) && posts.content.length > 0) || (Array.isArray(posts) && posts.length > 0)) ? (
              <div className="space-y-6">
                {(posts?.content || posts)?.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onVote={handleVote}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {selectedCategory ? 'No posts in this category yet' : 'No posts yet'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {selectedCategory 
                    ? 'Be the first to start a conversation in this category!'
                    : 'Be the first to post and start the conversation!'
                  }
                </p>
                <button
                  onClick={() => navigate('/create-post')}
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Post</span>
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Categories Filter */}
              <div className="glass-card rounded-xl p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Filter className="w-5 h-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={() => handleCategoryFilter('')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                      !selectedCategory
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    All Posts
                  </button>
                  
                  {categories?.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryFilter(category.id.toString())}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                        selectedCategory === category.id.toString()
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/create-post')}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Post</span>
                  </button>
                  
                  <button
                    onClick={() => navigate('/trending')}
                    className="w-full btn-secondary flex items-center justify-center space-x-2"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>View Trending</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/create-post')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-40"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Home;
