import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo' });
  const [msg, setMsg] = useState(null);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    try { setTasks(await api('/tasks')); }
    catch (e) { setMsg({ type: 'error', text: e.message }); }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setMsg(null);
    try {
      if (editing) {
        await api(`/tasks/${editing}`, { method: 'PUT', body: form });
        setMsg({ type: 'ok', text: 'Updated' });
      } else {
        await api('/tasks', { method: 'POST', body: form });
        setMsg({ type: 'ok', text: 'Created' });
      }
      setForm({ title: '', description: '', status: 'todo' });
      setEditing(null);
      load();
    } catch (e) { setMsg({ type: 'error', text: e.message }); }
  };

  const edit = (t) => { setEditing(t.id); setForm({ title: t.title, description: t.description || '', status: t.status }); };
  const remove = async (id) => {
    if (!confirm('Delete this task?')) return;
    try { await api(`/tasks/${id}`, { method: 'DELETE' }); load(); }
    catch (e) { setMsg({ type: 'error', text: e.message }); }
  };

  return (
    <>
      <div className="card">
        <h2>{editing ? 'Edit Task' : 'New Task'}</h2>
        {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
        <form onSubmit={submit}>
          <label>Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <label>Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="todo">Todo</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <div className="row">
            <button type="submit">{editing ? 'Save' : 'Create'}</button>
            {editing && <button type="button" className="secondary" onClick={() => { setEditing(null); setForm({ title: '', description: '', status: 'todo' }); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Your Tasks ({tasks.length})</h2>
        {tasks.length === 0 && <p style={{ opacity: 0.6 }}>No tasks yet.</p>}
        {tasks.map((t) => (
          <div key={t.id} className="task">
            <div>
              <strong>{t.title}</strong> <span className="badge">{t.status}</span>
              {t.description && <div style={{ opacity: 0.7, marginTop: 4 }}>{t.description}</div>}
            </div>
            <div className="row">
              <button className="secondary" onClick={() => edit(t)}>Edit</button>
              <button className="danger" onClick={() => remove(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
