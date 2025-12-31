const FoodReviewSkeleton = () => {
  return (
    <div className="border rounded-lg p-4 shadow animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full h-40 bg-gray-300 rounded mb-4"></div>

      {/* Title */}
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>

      {/* Description */}
      <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6 mb-3"></div>

      {/* Price */}
      <div className="h-4 bg-gray-300 rounded w-1/4"></div>
    </div>
  );
};

export default FoodReviewSkeleton;
