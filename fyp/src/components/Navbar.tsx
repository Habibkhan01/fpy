import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HomeIcon } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <HomeIcon className="h-6 w-6 text-black mr-2" />
          <span className="text-xl font-bold">NESTIFY</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-gray-900"
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/properties" 
            className={({ isActive }) => 
              isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-gray-900"
            }
          >
            Properties
          </NavLink>
          <NavLink 
            to="/property/1" 
            className={({ isActive }) => 
              isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-gray-900"
            }
          >
            Property Details
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-gray-900"
            }
          >
            Contact Us
          </NavLink>
        </div>
        
        <Link 
          to="/list-property"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300"
        >
          List Your Property
        </Link>
        
        <button className="md:hidden flex items-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;