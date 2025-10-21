import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";

const Navber = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  const handleLogout = () => {
    signOut(auth).then(() => {
      navigate("/");
    });
  };

  return (
    <header className="bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center space-x-6">
          <img
            src="https://cdn-icons-png.freepik.com/512/3776/3776465.png"
            alt=""
            className="w-20 h-20"
          />
          <Link to="/" className="text-xl font-semibold">
            SkillSwap
          </Link>
          <nav className="hidden md:flex space-x-4 text-sm">
            <Link to="/">Home</Link>
            <Link to="/profile">My Profile</Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          {!user ? (
            <>
              <Link to="/login" className="px-3 py-1">
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-2">
                <img
                  src={user.photoURL || "https://www.gravatar.com/avatar?d=mp"}
                  alt="avatar"
                  title={user.displayName || user.email}
                  className="w-8 h-8 rounded-full"
                />
                <button onClick={handleLogout} className="px-3 py-1 text-sm">
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navber;
