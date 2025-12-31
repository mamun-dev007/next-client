import React from "react";
import FoodSkeleton from "@/components/skeletons/FoodSkeleton";
import ReviewSkeleton from "@/components/skeletons/ReviewSkeleton";

const loading = () => {
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(12)].map((_, index) => (
        <FoodSkeleton key={index}/>
      ))}
    </div>
  );
};

export default loading;
