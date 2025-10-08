import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../utils/network-data';

function AuthRegister() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    setLoading(true);
    setError('');
    setSuccess('');
    const { error } = await register({ name: name.trim(), email: email.trim(), password: password.trim() });
    setLoading(false);
    if (error) {
      setError('Pendaftaran gagal. Coba lagi.');
      return;
    }
    setSuccess('Pendaftaran berhasil. Silakan masuk.');
    setTimeout(() => navigate('/login'), 800);
  }

  return (
    <div className="note-app__body" style={{ maxWidth: 500, margin: '80px auto' }}>
      <h2 style={{ marginBottom: 16 }}>Daftar</h2>
      <form onSubmit={handleSubmit} className="note-input">
        <input
          type="text"
          placeholder="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? <p style={{ color: '#ff5f52', margin: '8px 0' }}>{error}</p> : null}
        {success ? <p style={{ color: '#4fc3f7', margin: '8px 0' }}>{success}</p> : null}
        <button type="submit" disabled={loading}>{loading ? 'Memproses...' : 'Daftar'}</button>
      </form>
      <p style={{ marginTop: 12 }}>
        Sudah punya akun? <Link to="/login">Masuk</Link>
      </p>
    </div>
  );
}

export default AuthRegister;


