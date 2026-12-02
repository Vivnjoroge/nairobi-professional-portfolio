import { useState } from 'react';
import { api } from '../../api/client.js';
export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    try {
      const d = await api.post('/admin/login', { password });
      localStorage.setItem('nuru-admin-token', d.token);
      onLogin();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <main className="admin-wrap">
      <h1>Admin login</h1>
      <form className="admin-form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" style={{ alignSelf: end }}>
          Login
        </button>
      </form>
      {error && (
        <p className="field-error" aria-live="polite">
          {error}
        </p>
      )}
    </main>
  );
}
