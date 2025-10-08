import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import NoteDetail from './components/NoteDetail';
import AuthLogin from './components/AuthLogin';
import AuthRegister from './components/AuthRegister';
import { getActiveNotes, addNote, deleteNote as apiDeleteNote, getUserLogged, putAccessToken, getAccessToken } from './utils/network-data';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppInner() {
  const [notes, setNotes] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { theme, toggleTheme } = useTheme();

  async function loadUserAndNotes() {
    setLoading(true);
    setError('');
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }
    const me = await getUserLogged();
    if (me.error) {
      setLoading(false);
      return;
    }
    setUser(me.data);
    const res = await getActiveNotes();
    if (!res.error) {
      setNotes(res.data);
    } else {
      setError('Gagal memuat catatan.');
    }
    setLoading(false);
  }

  useEffect(() => {
    loadUserAndNotes();
  }, []);

  async function handleAddNote({ title, body }) {
    const result = await addNote({ title, body });
    if (!result.error) {
      // prepend note baru atau reload daftar
      await loadUserAndNotes();
    } else {
      setError('Gagal menambah catatan.');
    }
  }

  async function handleDeleteNote(id) {
    const res = await apiDeleteNote(id);
    if (!res.error) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } else {
      setError('Gagal menghapus catatan.');
    }
  }

  function handleLogout() {
    putAccessToken('');
    setUser(null);
    setNotes([]);
  }

  return (
    <Router>
      <div className="note-app__header">
        <h1><Link to="/" className="note-item__title-link">Catatan Pribadi</Link></h1>
        <div>
          <button onClick={toggleTheme} className="note-detail__back-button" style={{ marginRight: 8 }}>
            {theme === 'dark' ? 'Terang' : 'Gelap'}
          </button>
          {user ? (
            <>
              <span style={{ marginRight: 12 }}>Halo, {user.name}</span>
              <button onClick={handleLogout} className="note-detail__back-button">Keluar</button>
            </>
          ) : (
            <>
              <Link to="/login" className="note-detail__back-button" style={{ marginRight: 8 }}>Masuk</Link>
              <Link to="/register" className="note-detail__back-button">Daftar</Link>
            </>
          )}
        </div>
      </div>
      <div className="note-app__body">
        {loading ? (
          <div className="container"><p>Memuat...</p></div>
        ) : (
          <Routes>
            <Route 
              path="/" 
              element={
                user ? (
                  <div className="container">
                    {error ? <p style={{ color: '#ff5f52' }}>{error}</p> : null}
                    <NoteForm onAddNote={handleAddNote} />
                    <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
                  </div>
                ) : (
                  <Navigate to="/login" replace />
                )
              } 
            />
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <AuthLogin onLoginSuccess={(u) => { setUser(u); loadUserAndNotes(); }} />} />
            <Route path="/register" element={user ? <Navigate to="/" replace /> : <AuthRegister />} />
            <Route 
              path="/note/:id" 
              element={user ? <NoteDetail onDeleteNote={handleDeleteNote} /> : <Navigate to="/login" replace />} 
            />
          </Routes>
        )}
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}

export default App;


