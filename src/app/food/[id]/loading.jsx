import FoodReviewSkeleton from '@/components/skeletons/FoodReviewSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className="grid grid-cols-1 gap-6">
      {[...Array(1)].map((_, index) => (
        <FoodReviewSkeleton key={index}/>
      ))}
    </div>
    );
};

export default loading;