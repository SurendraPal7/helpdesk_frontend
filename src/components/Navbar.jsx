import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRoleFromToken } from '../utils';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = getRoleFromToken();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex items-center gap-4 px-4">
        <Link to="/tickets" className="text-lg font-semibold py-4 inline-block">
          HelpDesk
        </Link>
        <nav className="flex gap-3 ml-4">
          <Link to="/tickets" className="text-sm text-gray-700 hover:underline">
            Tickets
          </Link>
          <Link to="/tickets/new" className="text-sm text-gray-700 hover:underline">
            New
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {token ? (
            <>
              <span className="text-sm text-gray-600">
                Role: <strong>{role || '—'}</strong>
              </span>
              <button
                onClick={logout}
                className="py-1 px-3 rounded bg-red-500 text-white text-sm hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-700 hover:underline">
                Login
              </Link>
              <Link to="/register" className="text-sm text-gray-700 hover:underline">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
