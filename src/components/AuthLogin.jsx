import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, putAccessToken, getUserLogged } from '../utils/network-data';

function AuthLogin({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    setError('');
    const { error, data } = await login({ email: email.trim(), password: password.trim() });
    if (error) {
      setLoading(false);
      setError('Email atau password salah.');
      return;
    }
    putAccessToken(data.accessToken);
    const me = await getUserLogged();
    setLoading(false);
    if (!me.error) {
      onLoginSuccess(me.data);
      navigate('/');
    } else {
      setError('Gagal mengambil data pengguna.');
    }
  }

  return (
    <div className="note-app__body" style={{ maxWidth: 500, margin: '80px auto' }}>
      <h2 style={{ marginBottom: 16 }}>Masuk</h2>
      <form onSubmit={handleSubmit} className="note-input">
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
        <button type="submit" disabled={loading}>{loading ? 'Memproses...' : 'Masuk'}</button>
      </form>
      <p style={{ marginTop: 12 }}>
        Belum punya akun? <Link to="/register">Daftar</Link>
      </p>
    </div>
  );
}

export default AuthLogin;


