import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApi } from '../hooks/useApi';
import { API_ENDPOINTS } from '../config/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Check, ArrowRight } from 'lucide-react';

const TopicSelection = () => {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const { user, updateUserTopics } = useAuth();
  const navigate = useNavigate();
  
  const { data: categories, loading, error } = useApi(API_ENDPOINTS.CATEGORIES);

  const toggleTopic = (topicId) => {
    setSelectedTopics(prev => {
      if (prev.includes(topicId)) {
        return prev.filter(id => id !== topicId);
      } else if (prev.length < 5) {
        return [...prev, topicId];
      }
      return prev;
    });
  };

  const handleContinue = async () => {
    if (selectedTopics.length < 5) return;
    
    try {
      await updateUserTopics(selectedTopics);
      navigate('/home');
    } catch (error) {
      console.error('Error updating topics:', error);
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Topics</h2>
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
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to ForumApp!
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Select your top 5 topics to personalize your feed
          </p>
          <p className="text-sm text-gray-500">
            Choose topics that interest you most. You can always change these later.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Topics selected: {selectedTopics.length}/5
            </span>
            <span className="text-sm text-gray-500">
              {selectedTopics.length < 5 ? `${5 - selectedTopics.length} more needed` : 'Ready to continue!'}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(selectedTopics.length / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {categories?.map((category) => (
            <div
              key={category.id}
              onClick={() => toggleTopic(category.id)}
              className={`glass-card rounded-xl p-6 cursor-pointer transition-all duration-200 ${
                selectedTopics.includes(category.id)
                  ? 'ring-2 ring-primary-500 bg-primary-50'
                  : 'hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.description || 'Join the conversation about this topic'}
                  </p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedTopics.includes(category.id)
                    ? 'bg-primary-600 border-primary-600'
                    : 'border-gray-300'
                }`}>
                  {selectedTopics.includes(category.id) && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={selectedTopics.length < 5}
            className={`inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-medium text-lg transition-all duration-200 ${
              selectedTopics.length >= 5
                ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>Continue to ForumApp</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          {selectedTopics.length < 5 && (
            <p className="text-sm text-gray-500 mt-4">
              Please select {5 - selectedTopics.length} more topic{5 - selectedTopics.length !== 1 ? 's' : ''} to continue
            </p>
          )}
        </div>

        {/* Skip Option */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/home')}
            className="text-gray-500 hover:text-gray-700 text-sm underline transition-colors duration-200"
          >
            Skip for now (you can select topics later)
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopicSelection;
