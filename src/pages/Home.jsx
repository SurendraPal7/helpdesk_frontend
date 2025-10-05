import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to HelpDesk</h1>
          <p className="text-lg md:text-xl mb-6">Track, manage, and resolve your tickets efficiently.</p>
          <div className="flex justify-center gap-4">
            <Link
              to="/tickets"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              View Tickets
            </Link>
            <Link
              to="/tickets/new"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Create Ticket
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Total Tickets</h3>
            <p className="text-3xl font-bold text-blue-600">124</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Open Tickets</h3>
            <p className="text-3xl font-bold text-green-600">37</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Breached SLA</h3>
            <p className="text-3xl font-bold text-red-600">5</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">Track Tickets</h3>
              <p className="text-gray-600">Monitor all tickets in real-time with detailed statuses.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">Assign & Collaborate</h3>
              <p className="text-gray-600">Assign tickets to agents and collaborate efficiently.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">SLA Monitoring</h3>
              <p className="text-gray-600">Track SLA deadlines and get alerts on breached tickets.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
