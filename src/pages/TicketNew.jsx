import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { idempotencyKey } from '../utils';

export default function TicketNew() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [slaHours, setSlaHours] = useState(24);
  const [priority, setPriority] = useState('normal');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const key = idempotencyKey();
      const res = await api.post('/tickets', { title, description, sla_hours: slaHours, priority }, { headers: { 'Idempotency-Key': key } });
      const data = res.data || res;
      const id = (data && data._id) || (res.data && res.data._id);
      navigate(`/tickets/${id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to create ticket');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">New Ticket</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={6}
          required
        />
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
          <label className="flex items-center gap-2 text-gray-700">
            SLA hours
            <input
              type="number"
              className="border border-gray-300 px-2 py-1 rounded w-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={slaHours}
              onChange={e => setSlaHours(Number(e.target.value))}
            />
          </label>
          <label className="flex items-center gap-2 text-gray-700 mt-2 sm:mt-0">
            Priority
            <select
              className="border border-gray-300 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </label>
        </div>
        <div>
          <button
            type="submit"
            disabled={busy}
            className={`w-full py-2 px-4 rounded text-white font-medium ${busy ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {busy ? 'Creating...' : 'Create Ticket'}
          </button>
        </div>
      </form>
    </div>
  );
}
