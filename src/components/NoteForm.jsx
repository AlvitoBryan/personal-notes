import React, { useState } from 'react';

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAddNote({ title: title.trim(), body: body.trim() });
    setTitle('');
    setBody('');
  }

  return (
    <form className="note-input" onSubmit={handleSubmit}>
      <h2>Buat Catatan</h2>
      <input
        type="text"
        placeholder="Judul"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Tuliskan catatanmu di sini..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default NoteForm;


