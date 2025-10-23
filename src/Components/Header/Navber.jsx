import React, { use } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { Link, NavLink } from "react-router";
import toast from "react-hot-toast";

const Navber = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Sign-out successful!", {
          style: {
            border: "1px solid #f97316",
            padding: "12px 16px",
            color: "#333",
            fontWeight: "500",
          },
          iconTheme: {
            primary: "#f97316",
            secondary: "#FFFAEE",
          },
        });
      })
      .catch((error) => console.log(error));
  };

  const link = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-orange-500 border-b-2 border-orange-500 font-semibold"
              : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/my_profile"
          className={({ isActive }) =>
            isActive
              ? "text-orange-500 border-b-2 border-orange-500 font-semibold"
              : "hover:text-orange-500 hover:border-b-2 hover:border-orange-500"
          }
        >
          My Profile
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="w-11/12 mx-auto">
        <div className="navbar">
          {/* Left side */}
          <div className="navbar-start">
            {/* Mobile dropdown */}
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
              >
                {link}
              </ul>
            </div>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <Link to="/">
                <img
                  src="https://cdn.worldvectorlogo.com/logos/gskill.svg"
                  alt="Logo"
                  className="w-20 h-20"
                />
              </Link>
              <h1 className="text-xl font-bold">Skill Swap</h1>
            </div>
          </div>

          {/* Center links */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu gap-4 text-lg menu-horizontal px-1">{link}</ul>
          </div>

          {/* Right side */}
          <div className="navbar-end gap-5 items-center">
            {/* User Avatar + Hover Name */}
            <div className="relative group">
              <img
                className="w-12 h-12  object-cover rounded-full border-2 border-green-500 cursor-pointer"
                src={
                  user?.photoURL
                    ? user.photoURL
                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="User Avatar"
              />
              {user && (
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {user?.displayName || "Anonymous User"}
                </span>
              )}
            </div>

            {/* Login / Logout Button */}
            {user ? (
              <button
                onClick={handleLogOut}
                className="btn hover:bg-orange-400 bg-orange-500 text-white font-bold text-lg rounded-xl  "
              >
                Logout
              </button>
            ) : (
              <Link
                to="/auth/login"
                className="btn hover:bg-orange-400 bg-orange-500 text-white font-bold text-lg rounded-xl"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navber;
