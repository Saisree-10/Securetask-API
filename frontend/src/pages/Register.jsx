import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, setAuth } from '../api/client';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' , role: ''});
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { token, user } = await api('/auth/register', { method: 'POST', body: form });
      setAuth(token, user);
      nav('/dashboard');
    } catch (e) { setErr(e.message); }
  };

  return (
    <div className="card">
      <h1>Register</h1>
      {err && <div className="msg error">{err}</div>}
      <form onSubmit={submit}>
        <label>Name</label><input value={form.name} onChange={upd('name')} />
        <label>Email</label><input value={form.email} onChange={upd('email')} />
        <label>Password (min 8)</label><input type="password" value={form.password} onChange={upd('password')} />
        <button type="submit">Create account</button>
      </form>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
