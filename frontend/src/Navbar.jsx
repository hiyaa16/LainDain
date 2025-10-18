import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser } from "react-icons/fa";
import { auth } from "./firebase-config"; // Adjust path!

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(u => setUser(u));
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md p-3 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left side: Logo + Desktop Search */}
        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center text-ld-primary text-xl font-bold">
            <span className="bg-ld-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-2">
              LD
            </span>
            Lain Dain
          </Link>
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search for items..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-ld-primary"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
          </div>
        </div>

        {/* Right side: Navigation Links */}
        <div className="flex items-center space-x-4">
          {!user && (
            <>
              <Link to="/signup" className="text-gray-700 hover:text-ld-primary font-semibold">
                Sign Up
              </Link>
              <Link to="/login" className="text-gray-700 hover:text-ld-primary font-semibold">
                Login
              </Link>
            </>
          )}
          {user && (
            <>
              <Link to="/profile" className="flex items-center text-gray-700 hover:text-ld-primary font-semibold">
                <FaUser className="mr-2 text-sm" /> Profile
              </Link>
              <button
                className="bg-ld-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition duration-150"
                // onClick={() => navigate("/list-item")} // Uncomment if List Item page exists
              >
                + List Item
              </button>
              <button
                className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition duration-150"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
