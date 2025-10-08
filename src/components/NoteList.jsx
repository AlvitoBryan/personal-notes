import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onDeleteNote }) {
  if (!notes.length) {
    return <p className="notes-list__empty-message">Tidak ada catatan</p>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDeleteNote} />
      ))}
    </div>
  );
}

export default NoteList;


