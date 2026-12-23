// ============================================================
// TODO LIST
// ============================================================
function TodoList() {
  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('FreeToolKit_todos') || '[]'); } catch { return []; }
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  const save = (ts) => { setTodos(ts); try { localStorage.setItem('FreeToolKit_todos', JSON.stringify(ts)); } catch {} };

  const addTodo = () => {
    if (!input.trim()) return;
    save([{ id: Date.now(), text: input.trim(), done: false, created: new Date().toLocaleString() }, ...todos]);
    setInput('');
  };

  const toggle = (id) => save(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const del = (id) => save(todos.filter(t => t.id !== id));
  const clearDone = () => save(todos.filter(t => !t.done));

  const filtered = filter === 'all' ? todos : filter === 'active' ? todos.filter(t => !t.done) : todos.filter(t => t.done);
  const doneCount = todos.filter(t => t.done).length;

  return (
    <div className="tool-panel" style={{ padding: 0 }}>
      {/* Input */}
      <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 10 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Add a new task… (press Enter)"
          style={{ flex: 1, margin: 0 }}
        />
        <button className="btn btn-primary" onClick={addTodo} style={{ flexShrink: 0, padding: '10px 18px' }}>+ Add</button>
      </div>

      {/* Stats + filters */}
      <div style={{ padding: '10px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{doneCount}/{todos.length} completed</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all','active','done'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600, border: '1.5px solid var(--border)', cursor: 'pointer', background: filter === f ? '#6366f1' : 'white', color: filter === f ? 'white' : 'var(--text-muted)', fontFamily: 'Poppins' }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        {doneCount > 0 && <button onClick={clearDone} style={{ fontSize: 11, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Clear done</button>}
      </div>

      {/* List */}
      <div style={{ minHeight: 200, maxHeight: 360, overflowY: 'auto' }}>
        {filtered.length === 0 && (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
            {filter === 'all' ? '✅ No tasks yet. Add one above!' : `No ${filter} tasks.`}
          </div>
        )}
        {filtered.map(todo => (
          <div key={todo.id} className="todo-item">
            <div className={`todo-check ${todo.done ? 'done' : ''}`} onClick={() => toggle(todo.id)}>
              {todo.done ? '✓' : ''}
            </div>
            <span className={`todo-text ${todo.done ? 'done' : ''}`}>{todo.text}</span>
            <button className="todo-del" onClick={() => del(todo.id)}>✕</button>
          </div>
        ))}
      </div>

      <div style={{ padding: '10px 16px', background: 'var(--bg)', borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-muted)' }}>
        💾 Tasks saved in your browser. They persist between visits.
      </div>
    </div>
  );
}

