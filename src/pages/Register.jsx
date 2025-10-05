import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { parseApiError } from '../api';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api.post('/auth/register', { email, password, role });
      if (res.data?.token) localStorage.setItem('token', res.data.token);
      alert('Registered successfully');
      navigate('/tickets');
    } catch (err) {
      console.error(err);
      const e = parseApiError(err);
      alert(e.error?.message || e.message || 'Register failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">Register</h2>
        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div>
            <label className="text-sm mr-2">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="user">user</option>
              <option value="agent">agent</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={busy}
            className={`w-full py-2 rounded text-white font-medium ${
              busy ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
            } transition`}
          >
            {busy ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600 text-center">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
