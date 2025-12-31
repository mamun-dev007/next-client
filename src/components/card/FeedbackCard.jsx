'use client';

import { useState, useEffect } from 'react';

export default function FeedbackCard({ feedbacks, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(feedbacks.message);
  const [isLoading, setIsLoading] = useState(false);
  const [timeAgo, setTimeAgo] = useState('');

  // Calculate time ago
  useEffect(() => {
    const calculateTimeAgo = () => {
      const now = new Date();
      const feedbackDate = new Date(feedbacks.date);
      const diffInSeconds = Math.floor((now - feedbackDate) / 1000);

      if (diffInSeconds < 60) {
        return `${diffInSeconds}s ago`;
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes}m ago`;
      } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours}h ago`;
      } else if (diffInSeconds < 2592000) {
        const days = Math.floor(diffInSeconds / 86400);
        return `${days}d ago`;
      } else if (diffInSeconds < 31536000) {
        const months = Math.floor(diffInSeconds / 2592000);
        return `${months}mo ago`;
      } else {
        const years = Math.floor(diffInSeconds / 31536000);
        return `${years}y ago`;
      }
    };

    setTimeAgo(calculateTimeAgo());

    // Update time every minute
    const interval = setInterval(() => {
      setTimeAgo(calculateTimeAgo());
    }, 60000);

    return () => clearInterval(interval);
  }, [feedbacks.date]);

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/feedback/${feedbacks._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        setIsEditing(false);
        onUpdate?.(feedbacks._id, message);
      }
    } catch (error) {
      console.error('Error updating feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this feedback?')) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/feedback/${feedbacks._id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        onDelete?.(feedbacks._id);
      }
    } catch (error) {
      console.error('Error deleting feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mb-4">
      {/* Message */}
      <div className="mb-3">
        {isEditing ? (
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent  text-black"
            rows="4"
            placeholder="Enter your feedback..."
          />
        ) : (
          <p className="text-gray-800 text-base leading-relaxed">
            {feedbacks.message}
          </p>
        )}
      </div>

      {/* Time ago */}
      <div className="text-sm text-gray-500 mb-4">
        about {timeAgo}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        {isEditing ? (
          <>
            <button
              onClick={handleUpdate}
              disabled={isLoading || !message.trim()}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setMessage(feedbacks.message);
              }}
              disabled={isLoading}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 disabled:opacity-50 transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={isLoading}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}