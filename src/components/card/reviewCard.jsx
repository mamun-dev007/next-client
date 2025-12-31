"use client";

import React, { useState } from "react";
import { Heart, Star } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

const ReviewCard = ({ review }) => {
  const { id, user, photo, rating, review: reviewText, likes, date } = review;

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes?.length || 0);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* <img
            />flex-shrink-0 */}
          <Image src={photo}
            alt={user}
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-200 " height={20} width={20}></Image>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-gray-900 truncate">
              {user}
            </h3>

            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-gray-600">{rating}.0</span>
            </div>

            <p className="mt-4 text-gray-700 leading-relaxed text-base">
              {reviewText}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <p className="text-sm text-gray-500">
            {format(new Date(date), "MMMM d, yyyy")}
          </p>

          <button
            onClick={handleLike}
            className="flex items-center space-x-2 px-5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                liked ? "fill-red-500 text-red-500" : "text-gray-600"
              }`}
            />
            <span className="font-medium text-gray-700">
              {likeCount} {likeCount === 1 ? "Like" : "Likes"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
