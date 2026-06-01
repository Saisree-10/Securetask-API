import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState(null);

  const load = async () => {
    try { setUsers(await api('/admin/users')); }
    catch (e) { setMsg({ type: 'error', text: e.message }); }
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm('Delete user?')) return;
    try { await api(`/admin/users/${id}`, { method: 'DELETE' }); load(); }
    catch (e) { setMsg({ type: 'error', text: e.message }); }
  };

  return (
    <div className="card">
      <h2>All Users (admin)</h2>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
      {users.map((u) => (
        <div key={u.id} className="task">
          <div>
            <strong>{u.name}</strong> <span className="badge">{u.role}</span>
            <div style={{ opacity: 0.7 }}>{u.email}</div>
          </div>
          <button className="danger" onClick={() => remove(u.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
