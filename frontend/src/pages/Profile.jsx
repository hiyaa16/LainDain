import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase-config";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaUniversity, FaEnvelope, FaPhone, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUserData() {
      if (!auth.currentUser) {
        navigate("/login");
        return;
      }
      const uid = auth.currentUser.uid;
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
      setLoading(false);
    }
    fetchUserData();
  }, [navigate]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <span className="animate-spin mr-2 text-lg">⏳</span> Loading profile...
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="flex justify-center items-center h-96">
        <span className="text-gray-500">No user data found.</span>
      </div>
    );
  }

  return (
    // Gradient background
    <div className="min-h-screen flex flex-col justify-center items-center"
      style={{
        background: "linear-gradient(135deg, #8c8cff 0%, #d1c1f7 53%, #f9e7e7 100%)",
        minHeight: "100vh",
        padding: "0",
      }}
    >
      <div className="max-w-xl w-full bg-white/90 rounded-2xl shadow-2xl px-8 py-10 backdrop-blur-md">
        <div className="flex flex-col items-center mb-8">
          <FaUserCircle className="text-indigo-400 mb-2" size={70} />
          <h1 className="text-3xl font-extrabold mb-2">Hi, {userData.name}</h1>
          <span className="text-md text-gray-500">{userData.email}</span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FaUniversity className="text-purple-400" />
            <span className="font-semibold text-gray-700">College:</span>
            <span>{userData.college}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FaPhone className="text-green-400" />
            <span className="font-semibold text-gray-700">Phone:</span>
            <span>{userData.phone}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FaEnvelope className="text-blue-400" />
            <span className="font-semibold text-gray-700">Email:</span>
            <span>{userData.email}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            {userData.verifiedFace ? (
              <>
                <FaCheckCircle className="text-green-600" />
                <span className="font-semibold text-gray-700">Face Verified:</span>
                <span className="text-green-700 font-bold">Yes</span>
              </>
            ) : (
              <>
                <FaTimesCircle className="text-red-500" />
                <span className="font-semibold text-gray-700">Face Verified:</span>
                <span className="text-red-700 font-bold">No</span>
              </>
            )}
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-2 rounded-full font-semibold text-lg hover:bg-red-700 shadow transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
