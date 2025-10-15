import React from 'react';
import { mockStories } from '../mock';

const Stories = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {mockStories.map((story) => (
          <div key={story.id} className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                <div className="w-full h-full rounded-full bg-white p-[2px]">
                  <img
                    src={story.avatar}
                    alt={story.username}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
            <span className="text-xs text-gray-700 max-w-[64px] truncate">{story.username}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;