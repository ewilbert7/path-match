import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="bg-white text-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo + Text on the left */}
        <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          <span className="text-xl font-semibold">PathMatch</span>
        </Link>

        {/* Nav Links on the right */}
        <nav className="flex space-x-6 items-center">
          <Link
            to="/application"
            className="text-blue-600 border border-blue-600 px-4 py-2 rounded-md font-bold hover:bg-blue-50 transition duration-200"
          >
            Application Process
          </Link>
          <Link
            to="/mentor-mentee-dashboard"
            className="text-blue-600 border border-blue-600 px-4 py-2 rounded-md font-bold hover:bg-blue-50 transition duration-200"
          >
            Dashboard
          </Link>
          <a
            href="https://mcrpathways.org/about-mcr-pathways/"
            className="text-blue-600 border border-blue-600 px-4 py-2 rounded-md font-bold hover:bg-blue-50 transition duration-200"
          >
            About Us
          </a>
          <Link
            to="/signup"
            className="bg-blue-600 font-bold text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            JOIN US
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
