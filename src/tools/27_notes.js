// ============================================================
function NoteTaker() {
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('FreeToolKit_notes') || '[]'); } catch { return []; }
  });
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { toast, copy, clearToast } = useCopy();

  const save = (ns) => { setNotes(ns); try { localStorage.setItem('FreeToolKit_notes', JSON.stringify(ns)); } catch {} };

  const newNote = () => {
    const note = { id: Date.now(), title: 'Untitled Note', body: '', updated: new Date().toLocaleString() };
    const ns = [note, ...notes];
    save(ns); setActiveId(note.id); setTitle(note.title); setBody(note.body);
  };

  const selectNote = (note) => { setActiveId(note.id); setTitle(note.title); setBody(note.body); };

  const updateNote = (newTitle, newBody) => {
    setTitle(newTitle); setBody(newBody);
    const ns = notes.map(n => n.id === activeId ? { ...n, title: newTitle, body: newBody, updated: new Date().toLocaleString() } : n);
    save(ns);
  };

  const deleteNote = (id) => {
    const ns = notes.filter(n => n.id !== id);
    save(ns);
    if (activeId === id) { setActiveId(null); setTitle(''); setBody(''); }
  };

  const activeNote = notes.find(n => n.id === activeId);

  return (
    <div className="tool-panel" style={{ padding: 0 }}>
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="notes-layout">
        {/* Sidebar */}
        <div className="notes-sidebar">
          <div className="notes-sidebar-header">
            <span>📓 Notes ({notes.length})</span>
            <button onClick={newNote} style={{ background: '#6366f1', color: 'white', border: 'none', borderRadius: 8, padding: '4px 10px', fontSize: 18, cursor: 'pointer', fontWeight: 700, lineHeight: 1 }}>+</button>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {notes.length === 0 && (
              <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                No notes yet.<br />Click + to create one.
              </div>
            )}
            {notes.map(note => (
              <div key={note.id} className={`note-item ${activeId === note.id ? 'active' : ''}`} onClick={() => selectNote(note)}>
                <div className="note-item-title">{note.title || 'Untitled'}</div>
                <div className="note-item-preview">{note.body?.slice(0, 40) || 'Empty note'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="notes-editor">
          {!activeNote ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 40 }}>📓</div>
              <div style={{ fontSize: 14 }}>Select a note or create a new one</div>
              <button className="btn btn-primary" onClick={newNote}>+ New Note</button>
            </div>
          ) : (
            <>
              <div className="notes-editor-header">
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Last saved: {activeNote.updated}</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                  <button className="copy-btn" onClick={() => copy(body, 'Note copied!')}>📋 Copy</button>
                  <button onClick={() => deleteNote(activeId)} style={{ background: 'none', border: '1.5px solid #ef4444', color: '#ef4444', borderRadius: 8, padding: '4px 10px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>🗑 Delete</button>
                </div>
              </div>
              <div className="notes-editor-body">
                <input
                  className="notes-title-input"
                  value={title}
                  onChange={e => updateNote(e.target.value, body)}
                  placeholder="Note title…"
                />
                <textarea
                  className="notes-body-textarea"
                  value={body}
                  onChange={e => updateNote(title, e.target.value)}
                  placeholder="Start writing your note here…"
                />
              </div>
            </>
          )}
        </div>
      </div>
      <div style={{ padding: '10px 16px', background: 'var(--bg)', borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-muted)' }}>
        💾 Notes are saved automatically in your browser's local storage.
      </div>
    </div>
  );
}

