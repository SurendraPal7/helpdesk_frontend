import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';           // <-- import Home
import Login from './pages/Login';
import Register from './pages/Register';
import TicketsList from './pages/TicketsList';
import TicketNew from './pages/TicketNew';
import TicketDetail from './pages/TicketDetail';

export default function App(){
  return (
    <div>
      <Navbar />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />                {/* <-- Home page */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/tickets" element={<ProtectedRoute><TicketsList/></ProtectedRoute>} />
          <Route path="/tickets/new" element={<ProtectedRoute><TicketNew/></ProtectedRoute>} />
          <Route path="/tickets/:id" element={<ProtectedRoute><TicketDetail/></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} /> {/* fallback */}
        </Routes>
      </main>
    </div>
  );
}
