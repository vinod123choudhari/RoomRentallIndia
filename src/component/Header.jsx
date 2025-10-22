import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md relative z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        
        {/* Logo + Brand Name */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/OIP.jpeg"   // 👈 use public folder, not full path
            alt="Rental Logo"
            className="h-10 w-10 rounded-full"
          />
          <span className="text-2xl font-bold text-blue-600">
            RoomRental
          </span>
        </Link>

        <div className="flex items-center space-x-4 relative">
          <nav className="flex space-x-4 items-center">
            <Link to="/login" className="hover:text-blue-600">Login</Link>
            <Link to="/signup" className="hover:text-blue-600">Signup</Link>

            {/* Hamburger / Dropdown */}
            <div className="relative">
              {/* Hamburger button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex flex-col space-y-1.5 p-2 rounded-md hover:bg-gray-100 focus:outline-none"
              >
                <span className="block h-0.5 w-6 bg-black"></span>
                <span className="block h-0.5 w-6 bg-black"></span>
                <span className="block h-0.5 w-6 bg-black"></span>
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-md border p-2 space-y-2 z-50">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>Profile</Link>
                  <Link to="/listing" className="block px-4 py-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>Listing</Link>
                  <Link to="/prices" className="block px-4 py-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>Prices</Link>
                  <Link to="/featured-products" className="block px-4 py-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>Featured Products</Link>
                  <Link to="/feedback" className="block px-4 py-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>Feedback Form</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>

      {/* Blur overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40"
          onClick={() => setMenuOpen(false)} // close on outside click
        ></div>
      )}
    </header>
  );
}
