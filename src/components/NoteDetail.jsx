import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { showFormattedDate } from '../utils';

function NoteDetail({ notes, onDeleteNote }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const note = notes.find((note) => note.id === parseInt(id));

  if (!note) {
    return (
      <div className="container">
        <div className="note-detail">
          <h2>Catatan tidak ditemukan</h2>
          <button 
            className="note-detail__back-button" 
            onClick={() => navigate('/')}
          >
            Kembali ke Daftar Catatan
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      onDeleteNote(note.id);
      navigate('/');
    }
  };

  return (
    <div className="container">
      <div className="note-detail">
        <div className="note-detail__header">
          <button 
            className="note-detail__back-button" 
            onClick={() => navigate('/')}
          >
            ← Kembali
          </button>
          <div className="note-detail__actions">
            <button 
              className="note-detail__delete-button" 
              onClick={handleDelete}
            >
              Hapus Catatan
            </button>
          </div>
        </div>
        
        <div className="note-detail__content">
          <h1 className="note-detail__title">{note.title}</h1>
          <p className="note-detail__date">{showFormattedDate(note.createdAt)}</p>
          <div className="note-detail__body">
            {note.body.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteDetail;
