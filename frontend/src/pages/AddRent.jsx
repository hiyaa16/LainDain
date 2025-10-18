// src/pages/AddRent.jsx
import React, { useState } from "react";
import { db, auth } from "../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const categories = ["Books", "Electronics", "Stationery", "Clothing", "Furniture", "Sports Equipment"];

export default function AddRent() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: categories[0],
    price: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.price) {
      alert("Title and Price are required");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "posts"), {
        ...formData,
        ownerUid: auth.currentUser.uid,
        rental_count: 0,
        timestamp: serverTimestamp(),
        type: "rent"
      });
      alert("Rent post added successfully");
      navigate("/");
    } catch (err) {
      alert("Failed to add rent post: " + err.message);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg space-y-6">
      <h2 className="text-2xl font-bold">Add New Item to Rent</h2>

      <input
        type="text"
        name="title"
        placeholder="Item Name"
        value={formData.title}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      />

      <textarea
        name="description"
        placeholder="Description (optional)"
        value={formData.description}
        onChange={handleChange}
        className="border p-2 rounded w-full"
        rows={4}
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      >
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>

      <input
        type="number"
        name="price"
        placeholder="Price / Day (₹)"
        value={formData.price}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      />

      <button
        disabled={loading}
        className="bg-green-600 text-white py-2 rounded w-full hover:bg-green-700 transition"
      >
        {loading ? "Adding..." : "Add Item"}
      </button>
    </form>
  );
}
