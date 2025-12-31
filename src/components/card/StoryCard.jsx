import Link from "next/link";
import React from "react";

const StoryCard = ({ story }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
      <img
        src={story.image}
        alt={story.Name}
        className="object-cover w-full h-72"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-black py-1">
          {story.Name}
        </h2>

        <p className="text-sm text-gray-500">
          {story.designation}
        </p>

        <p className="text-sm mt-1 text-gray-600">
          <span className="font-medium">Company:</span> {story.company}
        </p>

        <p className="text-sm text-gray-600">
          <span className="font-medium">Experience:</span>{" "}
          {story.exproience}
        </p>

        <p className="text-sm mt-2 text-gray-600">
          <span className="font-medium">Skills:</span> {story.Skill}
        </p>

        <p className="text-sm text-gray-600 mt-3 line-clamp-3">
          {story.story}
        </p>

        <Link
          href={`/stories/${story.id}`}
          className="inline-block mt-4 w-full bg-blue-600 text-white py-2 text-center rounded-lg hover:bg-blue-700 transition"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default StoryCard;
