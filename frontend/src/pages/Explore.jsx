import React from 'react';
import { mockExplorePosts } from '../mock';
import { Heart } from 'lucide-react';

const Explore = () => {
  return (
    <div className="max-w-6xl mx-auto pt-6 px-4">
      <h1 className="text-2xl font-bold mb-6">Explore</h1>
      
      <div className="grid grid-cols-3 gap-1 md:gap-2">
        {mockExplorePosts.map((post) => (
          <div key={post.id} className="relative aspect-square bg-gray-100 group cursor-pointer overflow-hidden">
            <img
              src={post.image}
              alt="Explore post"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2 text-white">
                <Heart className="w-6 h-6 fill-white" />
                <span className="font-semibold">{post.likes.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;