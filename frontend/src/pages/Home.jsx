import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa'; 
import HeroImage from '../assets/clgstu.webp'; 
import AddPostModal from './AddPostModal'; // same folder

const categories = ['Books', 'Electronics', 'Sports', 'Fashion', 'Study Tools'];

const Home = () => {
  const [showAddPost, setShowAddPost] = useState(false);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${HeroImage})` }}
        ></div>
        {/* Purple Overlay */}
        <div className="absolute inset-0 bg-purple-600 bg-opacity-70 backdrop-blur-sm"></div>
        {/* Content */}
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="text-white text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Share & Save Together
          </h1>
          <p className="text-white text-lg mb-10 opacity-90">
            Lend, rent, or borrow from fellow students. Build a sustainable campus community.
          </p>
          {/* Search Bar */}
          <div className="flex justify-center mb-6">
            <div className="relative w-full max-w-xl flex shadow-xl rounded-full overflow-hidden">
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                className="pl-6 pr-4 py-4 w-full text-lg text-gray-700 focus:outline-none" 
              />
              <button className="bg-blue-600 text-white px-8 py-4 text-lg font-semibold hover:bg-blue-700 transition">
                Search
              </button>
            </div>
          </div>
          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button 
                key={category} 
                className="text-white border border-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-purple-600 transition duration-200"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Floating Plus Icon */}
      <button
        className="fixed bottom-6 right-6 bg-red-500 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-red-600 transition z-50"
        onClick={() => setShowAddPost(true)}
      >
        <FaPlus />
      </button>
      {/* Add Post Modal */}
      <AddPostModal show={showAddPost} onClose={() => setShowAddPost(false)} />
    </div>
  );
};

export default Home;
