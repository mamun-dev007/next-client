import ReviewSkeleton from "@/components/skeletons/ReviewSkeleton";
import React from "react";

const Loading = () => {
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(12)].map((_, index) => (
        <ReviewSkeleton key={index}></ReviewSkeleton>
      ))}
    </div>
  );
};

export default Loading;
