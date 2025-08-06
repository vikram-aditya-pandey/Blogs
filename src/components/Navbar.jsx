import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'text-blue-600 font-semibold underline underline-offset-4'
      : 'text-gray-800';

  return (
    <nav className="w-full px-6 py-4 bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold text-blue-600">MyApp</div>
        <ul className="flex gap-8 text-md font-medium">
          <li>
            <Link
              to="/"
              className={`hover:text-blue-500 transition duration-200 ${isActive(
                '/'
              )}`}
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/register"
              className={`hover:text-blue-500 transition duration-200 ${isActive(
                '/register'
              )}`}
            >
              Register
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link
                  to="/dashboard"
                  className={`hover:text-blue-500 transition duration-200 ${isActive(
                    '/dashboard'
                  )}`}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/create"
                  className={`hover:text-blue-500 transition duration-200 ${isActive(
                    '/create'
                  )}`}
                >
                  Create Blog
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
