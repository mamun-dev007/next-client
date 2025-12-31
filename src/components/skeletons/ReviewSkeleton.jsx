import React from 'react';

const ReviewSkeleton = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
    <div className="p-6">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-4">
          <div className="h-7 bg-gray-300 rounded w-48" />
          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-5 h-5 bg-gray-300 rounded" />
            ))}
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-300 rounded" />
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-11/12" />
            <div className="h-4 bg-gray-300 rounded w-9/12" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-t pt-6">
        <div className="h-4 bg-gray-300 rounded w-32" />
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-gray-300 rounded" />
          <div className="h-5 bg-gray-300 rounded w-20" />
        </div>
      </div>
    </div>
  </div>
    );
};

export default ReviewSkeleton;