import React from 'react';

const FoodSkeleton = () => {
  return (<div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      {/* Image Placeholder */}
      <div className="w-full h-64 bg-gray-300"></div>

      {/* Content */}
      <div className="p-5 bg-black text-white">
        {/* Title */}
        <div className="h-8 bg-gray-600 rounded w-3/4 mb-3"></div>

        {/* Category */}
        <div className="h-5 bg-gray-700 rounded w-1/3 mb-4"></div>

        {/* Price */}
        <div className="h-8 bg-green-800 rounded w-32 mb-6"></div>

        {/* Buttons */}
        <div className="flex justify-between gap-4">
          <div className="h-12 bg-blue-600 rounded-lg flex-1"></div>
          <div className="h-12 bg-gray-800 rounded-lg flex-1"></div>
        </div>
      </div>
    </div>
  );
};

export default FoodSkeleton;