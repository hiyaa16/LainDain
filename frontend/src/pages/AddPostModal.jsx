import React from "react";
import { useNavigate } from "react-router-dom";

export default function AddPostModal({ show, onClose }) {
  const navigate = useNavigate();

  if (!show) return null;

  return (
    <div 
      className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-40 z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl p-6 shadow-2xl space-y-5 w-[300px] text-center"
        onClick={e => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4">Add New Post</h3>
        <button
          onClick={() => { onClose(); navigate("/add-lend"); }}
          className="block w-full bg-violet-600 text-white py-2 rounded font-semibold hover:bg-violet-700 transition mb-2"
        >
          Add Post for Lending
        </button>
        <button
          onClick={() => { onClose(); navigate("/add-rent"); }}
          className="block w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition mb-2"
        >
          Add Post for Renting
        </button>
        <button
          onClick={onClose}
          className="block w-full text-gray-700 mt-2 underline font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
