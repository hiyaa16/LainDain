import React, { useEffect, useState } from "react";
import { db } from "../firebase-config";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import laptopImg from '../assets/Laptop.jpg';
import bookImg from '../assets/book.jpg';
import bottleImg from '../assets/bottle.jpg';
import shoesImg from '../assets/shoes.jpg';
import chairImg from '../assets/chair.jpg';
import calculatorImg from '../assets/calculator.jpg';
import bagImg from '../assets/bag.jpg';
import shirtImg from '../assets/shirt.jpg';


const imageMap = {
  'Laptop.jpg': laptopImg,
  'book.jpg': bookImg,
  'bottle.jpg': bottleImg,
  'shoes.jpg': shoesImg,
  'chair.jpg': chairImg,
  'calculator.jpg': calculatorImg,
  'bag.jpg': bagImg,
  'shirt.jpg': shirtImg
};

const categoryColors = {
  Books: "bg-purple-100 text-purple-700 border border-purple-200",
  Electronics: "bg-blue-100 text-blue-700 border border-blue-200",
  Stationery: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  Clothing: "bg-pink-100 text-pink-700 border border-pink-200",
  Furniture: "bg-green-100 text-green-700 border border-green-200",
  "Sports Equipment": "bg-orange-100 text-orange-700 border border-orange-200"
};

const ProductCard = ({ post }) => {
    const imageUrl = imageMap[post.image] || laptopImg;
    const categoryStyle = categoryColors[post.category] || 'bg-gray-100 text-gray-700 border border-gray-200';

    return (
        <div 
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:shadow-violet-200 transition-all duration-300 flex flex-col w-full overflow-hidden cursor-pointer border border-gray-100"
        >
            {/* --- Card Image Area --- */}
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={post.title}
                    // Image height kept at h-60 for a wider but still tall look
                    className="w-full h-60 object-cover rounded-t-xl" 
                />
                
                {/* Category Tag */}
                <span className={`absolute left-4 bottom-4 px-3 py-1 rounded-full text-xs font-semibold ${categoryStyle}`}>
                    {post.category}
                </span>

                {/* Wishlist Button */}
                <button
                    className="absolute top-4 right-4 text-white bg-black/40 hover:bg-white/90 backdrop-blur-sm rounded-full p-2 transition hover:text-red-500 shadow-md"
                    aria-label="wishlist"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.343l-6.828-6.829a4 4 0 010-5.656z"/></svg>
                </button>
            </div>

            {/* --- Card Content Area --- */}
            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-1 text-gray-800 line-clamp-1">{post.title}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{post.description || "A highly-rated item perfect for campus requirements."}</p>
                
                {/* Location & Time Meta */}
                <div className="flex text-xs text-gray-400 mb-4 items-center gap-3">
                    <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        Main Campus
                    </span> 
                    <span className="text-gray-300">•</span>
                    <span>{Math.floor(Math.random() * 24) + 1}h ago</span>
                </div>
                
                {/* Price and Action Button */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                        <span className="text-violet-600 font-extrabold text-2xl">₹{post.price}</span>
                        <span className="ml-1 text-gray-500 text-sm">/ day</span>
                    </div>
                    <button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg px-5 py-2 font-semibold text-base transition shadow-lg shadow-violet-300/50">
                        Rent Now
                    </button>
                </div>
            </div>
        </div>
    );
}

// ---
// ## TrendingPosts Component (Container)
// ---

function TrendingPosts() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      // CHANGED: Fetching up to 8 posts to fill two rows of 4 items each
      const q = query(collection(db, 'posts'), orderBy('rental_count', 'desc'), limit(8)); 
      const snap = await getDocs(q);
      setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchData();
  }, []);

  return (
    // max-w-7xl container gives maximum width for the cards to expand
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8"> 
      <h2 className="text-3xl font-bold mb-8 flex items-center text-gray-800">
        <span className="text-4xl align-middle mr-3" role="img" aria-label="trending">🔥</span>
        Trending Now
      </h2>
      
      {/* CRITICAL CHANGE: lg:grid-cols-4 for 4 wide cards per row, utilizing the max-w-7xl width */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <ProductCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
export default TrendingPosts;