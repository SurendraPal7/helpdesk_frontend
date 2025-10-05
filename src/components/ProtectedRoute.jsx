import React from 'react';
import { Navigate } from 'react-router-dom';
import { getRoleFromToken } from '../utils';

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('token');
  const role = getRoleFromToken();

  // If not logged in, redirect
  if (!token) return <Navigate to="/login" replace />;

  // If role is required and doesn't match, redirect to unauthorized page
  if (requiredRole && role !== requiredRole) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="bg-white p-8 rounded shadow text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Unauthorized</h1>
          <p className="text-gray-700 mb-6">
            You do not have permission to access this page.
          </p>
          <a
            href="/"
            className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return children;
}
