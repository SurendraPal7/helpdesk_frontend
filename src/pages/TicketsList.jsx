import React, { useEffect, useState } from 'react';
import api from '../api';
import Pagination from '../components/Pagination';

export default function TicketsList() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [nextOffset, setNextOffset] = useState(null);
  const [breachedOnly, setBreachedOnly] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchTickets() {
    setLoading(true);
    try {
      const params = { limit, offset, q: q || undefined, breached: breachedOnly ? true : undefined };
      const res = await api.get('/tickets', { params });
      const data = res.data || res;
      setItems(data.items || []);
      setNextOffset(data.next_offset ?? null);
    } catch (err) {
      console.error(err);
      alert('Failed to load tickets');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchTickets(); }, [offset, q, breachedOnly]);

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Tickets</h1>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search title/description/comment"
          className="border border-gray-300 px-4 py-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => setOffset(0)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Search
        </button>
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={breachedOnly}
            onChange={e => setBreachedOnly(e.target.checked)}
            className="accent-blue-600"
          />
          <span className="text-sm">Breached only</span>
        </label>
      </div>

      {/* Tickets List */}
      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : (
        <div className="space-y-4">
          {items.map(t => (
            <div key={t._id} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <a href={`/tickets/${t._id}`} className="text-xl font-semibold text-blue-700 hover:underline">{t.title}</a>
              <p className="text-gray-600 mt-1">{t.description}</p>
              <div className="text-sm text-gray-500 mt-2">
                Status: <span className="font-medium">{t.status}</span> • Priority: <span className="font-medium">{t.priority}</span> • SLA: {t.slaDeadline ? new Date(t.slaDeadline).toLocaleString() : 'N/A'}
                {t.slaBreached && <span className="ml-3 text-red-600 font-semibold">BREACHED</span>}
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500">No tickets found.</p>}
        </div>
      )}

      {/* Pagination */}
      <Pagination offset={offset} limit={limit} nextOffset={nextOffset} onChange={o => setOffset(o)} />
    </div>
  );
}
