import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { auth } from "./firebase-config";

import Navbar from "./Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import TrendingPosts from "./pages/TrendingPosts";
import Profile from "./pages/Profile";
import AddPostModal from "./pages/AddPostModal"; 
import AddLend from "./pages/AddLend";  
import AddRent from "./pages/AddRent";

// Route protection wrapper
function PrivateRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(u => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div>Loading...</div>;

  return user ? children : <Navigate to="/login" replace />;
}

// Adds TrendingPosts + AddPostModal + Plus button only on home route
function WithTrendingPosts({ children }) {
  const location = useLocation();
  const [showAddPostModal, setShowAddPostModal] = useState(false);

  if (location.pathname === "/") {
    return (
      <>
        {children}
        <TrendingPosts />
        <button
          className="fixed bottom-6 right-6 bg-red-500 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-red-600 transition z-50"
          onClick={() => setShowAddPostModal(true)}
        >
          +
        </button>
        <AddPostModal show={showAddPostModal} onClose={() => setShowAddPostModal(false)} />
      </>
    );
  }

  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <WithTrendingPosts>
          <Routes>
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/add-lend"
              element={
                <PrivateRoute>
                  <AddLend />
                </PrivateRoute>
              }
            />
            <Route
              path="/add-rent"
              element={
                <PrivateRoute>
                  <AddRent />
                </PrivateRoute>
              }
            />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </WithTrendingPosts>
      </div>
    </Router>
  );
}

export default App;
