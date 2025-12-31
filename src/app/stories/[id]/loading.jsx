import React from "react";

const Loading = () => {
  return (
    <div className="p-6 max-w-md mx-auto animate-pulse items-center justify-center">
      <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-5/6"></div>
    </div>
  );
};

export default Loading;
