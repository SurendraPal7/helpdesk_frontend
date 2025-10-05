import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { formatDate, getRoleFromToken } from '../utils';

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusChange, setStatusChange] = useState('');
  const [version, setVersion] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [posting, setPosting] = useState(false);

  const role = getRoleFromToken();

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await api.get(`/tickets/${id}`);
      const data = res.data || res;
      if (data.ticket) {
        setTicket(data.ticket);
        setComments(data.comments || []);
        setTimeline(data.timeline || []);
        setVersion(data.ticket.version);
      } else {
        setTicket(data);
        setVersion(data.version ?? null);
        try { const cRes = await api.get(`/tickets/${id}/comments`); setComments(cRes.data || cRes); } catch {}
        try { const tRes = await api.get(`/tickets/${id}/timeline`); setTimeline(tRes.data || tRes); } catch {}
      }
    } catch (err) {
      console.error(err);
      alert('Failed to load ticket');
    } finally { setLoading(false); }
  }

  useEffect(() => { fetchAll(); }, [id]);

  async function updateStatus() {
    if (!statusChange) return;
    try {
      const headers = { 'If-Match': version ?? '' };
      const res = await api.patch(`/tickets/${id}`, { status: statusChange }, { headers });
      const data = res.data || res;
      setTicket(data);
      setVersion(data.version);
      setStatusChange('');
    } catch (err) {
      if (err.response && err.response.status === 409) {
        alert('Conflict (stale update) — reloading latest');
        await fetchAll();
        return;
      }
      console.error(err);
      alert('Failed to update status');
    }
  }

  async function postComment() {
    if (!newComment.trim()) return;
    setPosting(true);
    try {
      const res = await api.post(`/tickets/${id}/comments`, { body: newComment });
      const data = res.data || res;
      setComments(prev => [...prev, data]);
      setNewComment('');
    } catch (err) {
      console.error(err);
      alert('Failed to post comment');
    } finally { setPosting(false); }
  }

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!ticket) return <p className="text-center mt-8">Ticket not found</p>;

  return (
    <div className="space-y-6 p-4 md:p-8 max-w-6xl mx-auto">
      {/* Ticket Details */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-2">{ticket.title}</h2>
        <p className="text-gray-700 mb-2">{ticket.description}</p>
        <div className="text-sm text-gray-500">
          Status: <strong>{ticket.status}</strong> • Version: <strong>{ticket.version}</strong> • SLA: {ticket.slaDeadline ? formatDate(ticket.slaDeadline) : 'N/A'}
          {ticket.slaBreached && <span className="ml-3 text-red-600 font-semibold">BREACHED</span>}
        </div>

        {/* Status Change (agent/admin) */}
        {(role === 'agent' || role === 'admin') && (
          <div className="mt-4 flex items-center gap-3">
            <select value={statusChange} onChange={e => setStatusChange(e.target.value)}
              className="border border-gray-300 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Change status...</option>
              <option value="open">open</option>
              <option value="in_progress">in_progress</option>
              <option value="resolved">resolved</option>
              <option value="closed">closed</option>
            </select>
            <button onClick={updateStatus} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Update</button>
          </div>
        )}

        {/* Assign Widget (admin only) */}
        {role === 'admin' && (
          <div className="mt-4">
            <AssignWidget ticket={ticket} onAssigned={fetchAll} />
          </div>
        )}
      </div>

      {/* Comments & Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Comments */}
        <section className="bg-white p-6 rounded-lg shadow flex flex-col">
          <h3 className="font-semibold mb-3 text-lg">Comments</h3>
          <ul className="space-y-3 max-h-64 overflow-auto mb-3">
            {comments.map(c => (
              <li key={c._id} className="border-b pb-2">
                <div>{c.body}</div>
                <div className="text-xs text-gray-500 mt-1">{c.authorId ? `by ${c.authorId}` : ''} • {formatDate(c.createdAt)}</div>
              </li>
            ))}
          </ul>
          <textarea value={newComment} onChange={e => setNewComment(e.target.value)} rows={3}
            className="w-full border border-gray-300 px-2 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Write a comment" />
          <button onClick={postComment} disabled={posting}
            className={`mt-2 w-full py-2 rounded text-white font-medium ${posting ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}>
            {posting ? 'Posting...' : 'Post Comment'}
          </button>
        </section>

        {/* Timeline */}
        <section className="bg-white p-6 rounded-lg shadow overflow-auto max-h-80">
          <h3 className="font-semibold mb-3 text-lg">Timeline</h3>
          <ul className="space-y-3">
            {timeline.map(ev => (
              <li key={ev._id} className="text-sm">
                <div className="font-medium">{ev.action}</div>
                <div className="text-xs text-gray-600">{ev.actorId ? `by ${ev.actorId}` : ''} • {formatDate(ev.createdAt)}</div>
                {ev.data && <pre className="text-xs text-gray-700 mt-1 break-words">{JSON.stringify(ev.data, null, 2)}</pre>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* AssignWidget */
function AssignWidget({ ticket, onAssigned }) {
  const [assignee, setAssignee] = useState('');
  const [busy, setBusy] = useState(false);

  const doAssign = async () => {
    if (!assignee) return alert('Enter assignee user id');
    setBusy(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch((import.meta.env.VITE_API_BASE || 'http://localhost:8000/api') + `/tickets/${ticket._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'If-Match': ticket.version ?? ''
        },
        body: JSON.stringify({ assigneeId: assignee })
      });
      if (res.status === 409) {
        alert('Conflict (stale). Refreshing...');
        onAssigned();
        return;
      }
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || 'Assign failed');
      }
      alert('Assigned');
      onAssigned();
    } catch (err) {
      console.error(err);
      alert('Assign failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="flex gap-2 items-center">
      <input placeholder="Assignee user id" value={assignee} onChange={e => setAssignee(e.target.value)}
        className="border border-gray-300 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      <button onClick={doAssign} disabled={busy}
        className={`bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 ${busy ? 'bg-indigo-300 cursor-not-allowed' : ''}`}>
        Assign
      </button>
    </div>
  );
}
