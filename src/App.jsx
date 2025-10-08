import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import NoteDetail from './components/NoteDetail';
import { getInitialData } from './utils';

function App() {
  const [notes, setNotes] = useState(getInitialData());

  function handleAddNote({ title, body }) {
    const newNote = {
      id: +new Date(),
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString()
    };
    setNotes((prev) => [newNote, ...prev]);
  }

  function handleDeleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <Router>
      <div className="container">
        <Routes>
          <Route 
            path="/" 
            element={
              <>
                <h1>Catatan Pribadi</h1>
                <NoteForm onAddNote={handleAddNote} />
                <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
              </>
            } 
          />
          <Route 
            path="/note/:id" 
            element={<NoteDetail notes={notes} onDeleteNote={handleDeleteNote} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


