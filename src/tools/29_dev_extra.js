// ============================================================
// DEVELOPER UTILITY TOOLS (extra)
// Pure formatting/minifying logic is kept in plain functions
// below; the React components only handle UI state.
// ============================================================

// ------------------------------------------------------------
// PURE LOGIC: JSON validation helpers
// ------------------------------------------------------------
function jsonValidationError(text) {
  if (!text.trim()) return 'Input is empty — paste some JSON to validate.';
  try { JSON.parse(text); return null; }
  catch (e) {
    const posMatch = String(e.message).match(/position (\d+)/);
    let detail = '';
    if (posMatch) {
      const pos = +posMatch[1];
      const upto = text.slice(0, pos);
      const line = upto.split('\n').length;
      const col = pos - upto.lastIndexOf('\n');
      detail = ` (line ${line}, column ${col})`;
    }
    return e.message + detail;
  }
}

function jsonSummary(text) {
  const val = JSON.parse(text);
  const type = Array.isArray(val) ? 'array' : (val === null ? 'null' : typeof val);
  let countLabel = '—', count = '';
  if (Array.isArray(val)) { countLabel = 'Items'; count = String(val.length); }
  else if (type === 'object') { countLabel = 'Top-level keys'; count = String(Object.keys(val).length); }
  else { countLabel = 'Value'; count = String(val); }
  return { type, countLabel, count, size: new Blob([text]).size };
}

// ------------------------------------------------------------
// PURE LOGIC: HTML formatter (beautifier)
// ------------------------------------------------------------
function formatHTMLSource(src, indentSize) {
  if (!src.trim()) throw new Error('Input is empty — paste some HTML to format.');
  if (!src.includes('<')) throw new Error('Input does not contain any HTML tags.');
  const VOID_TAGS = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
  const RAW_TAGS = new Set(['script','style','pre','textarea']);
  const lines = [];
  let depth = 0;
  let i = 0;
  const pad = () => ' '.repeat(Math.max(0, depth) * indentSize);
  const push = (s) => { if (s && s.trim() !== '') lines.push(s); };

  while (i < src.length) {
    if (src[i] === '<') {
      // Comments: keep whole block on its own line(s)
      if (src.startsWith('<!--', i)) {
        const end = src.indexOf('-->', i);
        const stop = end === -1 ? src.length : end + 3;
        src.slice(i, stop).split('\n').forEach(l => push(pad() + l.trim()));
        i = stop;
        continue;
      }
      const gt = src.indexOf('>', i);
      if (gt === -1) throw new Error('Unclosed tag starting at: ' + src.slice(i, i + 40));
      const tagText = src.slice(i, gt + 1);
      // doctype / processing instructions: standalone, no depth change
      if (tagText.startsWith('<!') || tagText.startsWith('<?')) {
        push(pad() + tagText);
        i = gt + 1;
        continue;
      }
      const nameMatch = tagText.match(/^<\s*\/?\s*([a-zA-Z0-9:-]+)/);
      const tagName = nameMatch ? nameMatch[1].toLowerCase() : '';
      const isClosing = /^<\s*\//.test(tagText);
      const isSelfClosing = /\/\s*>$/.test(tagText);

      if (isClosing) {
        depth = Math.max(0, depth - 1);
        push(pad() + tagText);
      } else {
        push(pad() + tagText);
        if (!isSelfClosing && !VOID_TAGS.has(tagName)) {
          if (RAW_TAGS.has(tagName)) {
            // Keep raw content verbatim (script/style/pre/textarea)
            const closeRe = new RegExp('</\\s*' + tagName + '\\s*>', 'i');
            const rest = src.slice(gt + 1);
            const cm = rest.match(closeRe);
            const raw = cm ? rest.slice(0, cm.index) : '';
            const closeTag = cm ? cm[0] : '';
            raw.split('\n').forEach(l => {
              if (l.trim() !== '') lines.push(l.replace(/\s+$/, ''));
              else if (raw.split('\n').length > 2) lines.push('');
            });
            if (closeTag) push(pad() + closeTag);
            i = gt + 1 + (cm ? cm.index + closeTag.length : rest.length);
            continue;
          }
          depth++;
        }
      }
      i = gt + 1;
    } else {
      const next = src.indexOf('<', i);
      const stop = next === -1 ? src.length : next;
      const text = src.slice(i, stop).replace(/\s+/g, ' ').trim();
      if (text) push(pad() + text);
      i = stop;
    }
  }
  return lines.join('\n');
}

// ------------------------------------------------------------
// PURE LOGIC: CSS minifier (comment/whitespace stripping)
// ------------------------------------------------------------
function minifyCSSSource(css) {
  if (!css.trim()) throw new Error('Input is empty — paste some CSS to minify.');
  let out = '';
  let i = 0;
  let quote = null;
  let braceDepth = 0;
  const stripTrailingSpace = () => { while (out.endsWith(' ')) out = out.slice(0, -1); };
  const STRUCT_BOTH = new Set(['{', '}', ';', ',', '>']);
  const STRUCT_AFTER = new Set(['(', ':']);

  while (i < css.length) {
    const c = css[i];
    if (quote) {
      out += c;
      if (c === '\\') { out += css[i + 1] || ''; i += 2; continue; }
      if (c === quote) quote = null;
      i++;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; out += c; i++; continue; }
    if (c === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      i = end === -1 ? css.length : end + 2;
      out += ' '; // keep a separator in place of the comment
      continue;
    }
    if (/\s/.test(c)) {
      let j = i;
      while (j < css.length && /\s/.test(css[j])) j++;
      out += ' ';
      i = j;
      continue;
    }
    if (STRUCT_BOTH.has(c)) {
      stripTrailingSpace();
      out += c;
      if (c === '{') braceDepth++;
      if (c === '}') {
        braceDepth = Math.max(0, braceDepth - 1);
        // drop redundant trailing semicolon before a closing brace
        if (out.endsWith(';}')) out = out.slice(0, -2) + '}';
      }
      // skip the whole whitespace run that follows
      let k = i + 1;
      while (k < css.length && /\s/.test(css[k])) k++;
      i = k;
      continue;
    }
    if (STRUCT_AFTER.has(c)) {
      // inside a declaration block, "color : red" can safely become "color:red"
      if (c === ':' && braceDepth > 0) stripTrailingSpace();
      out += c;
      let k = i + 1;
      while (k < css.length && /\s/.test(css[k])) k++;
      i = k;
      continue;
    }
    out += c;
    i++;
  }
  return out.trim().replace(/;$/, '');
}

// ------------------------------------------------------------
// PURE LOGIC: safe JavaScript minifier
// Strips comments and indentation while keeping every newline
// (so automatic semicolon insertion behavior never changes).
// ------------------------------------------------------------
function minifyJSSource(js) {
  if (!js.trim()) throw new Error('Input is empty — paste some JavaScript to minify.');
  const n = js.length;
  let out = '';
  let i = 0;
  let prevSig = '';
  let pendingSpace = false;
  const REGEX_PRECEDERS = new Set(['(', '=', '[', ',', '!', '&', '|', '?', ':', ';', '{', '}', '+', '-', '*', '/', '%', '<', '>', '~', '^', '\n', '']);

  const emit = (ch) => {
    if (pendingSpace) {
      const last = out.charAt(out.length - 1);
      const skipBefore = ';})],:'.includes(ch) || ch === '\n' || last === '\n' || last === '';
      if (!skipBefore) out += ' ';
      pendingSpace = false;
    }
    out += ch;
    prevSig = ch;
  };
  const flushSpace = () => {
    if (pendingSpace) {
      const last = out.charAt(out.length - 1);
      if (last !== '' && last !== '\n' && last !== ' ') out += ' ';
      pendingSpace = false;
    }
  };

  while (i < n) {
    const c = js[i];
    // line comment
    if (c === '/' && js[i + 1] === '/') {
      while (i < n && js[i] !== '\n') i++;
      continue;
    }
    // block comment -> single separating space
    if (c === '/' && js[i + 1] === '*') {
      const end = js.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      pendingSpace = true;
      continue;
    }
    // string / template literal: copy verbatim
    if (c === '"' || c === "'" || c === '`') {
      flushSpace();
      let j = i + 1;
      out += c;
      while (j < n) {
        const d = js[j];
        out += d;
        if (d === '\\') { out += js[j + 1] || ''; j += 2; continue; }
        j++;
        if (d === c) break;
      }
      prevSig = c;
      i = j;
      continue;
    }
    // regex literal (heuristic): copy verbatim to closing slash
    if (c === '/' && REGEX_PRECEDERS.has(prevSig)) {
      flushSpace();
      let j = i + 1;
      let inClass = false;
      out += c;
      while (j < n) {
        const d = js[j];
        if (d === '\\') { out += d + (js[j + 1] || ''); j += 2; continue; }
        if (d === '\n') break; // wasn't a regex after all
        out += d;
        j++;
        if (d === '[') inClass = true;
        else if (d === ']') inClass = false;
        else if (d === '/' && !inClass) break;
      }
      prevSig = '/';
      i = j;
      continue;
    }
    if (c === '\n') { emit('\n'); i++; continue; }
    if (c === ' ' || c === '\t' || c === '\r') { pendingSpace = true; i++; continue; }
    emit(c);
    i++;
  }
  return out.trim().replace(/\n{2,}/g, '\n');
}

// ------------------------------------------------------------
// PURE LOGIC: SQL formatter
// ------------------------------------------------------------
const SQL_KEYWORDS = new Set(['SELECT','FROM','WHERE','GROUP','BY','ORDER','HAVING','LIMIT','OFFSET','UNION','ALL','INSERT','INTO','VALUES','UPDATE','SET','DELETE','CREATE','TABLE','DROP','ALTER','JOIN','INNER','LEFT','RIGHT','FULL','OUTER','CROSS','ON','AND','OR','NOT','IN','IS','NULL','LIKE','BETWEEN','AS','DISTINCT','CASE','WHEN','THEN','ELSE','END','EXISTS','ASC','DESC','WITH','RETURNING','CONFLICT','NOTHING']);
const SQL_PHRASES = ['GROUP BY','ORDER BY','UNION ALL','INSERT INTO','ON CONFLICT','INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL JOIN','CROSS JOIN','LEFT OUTER JOIN','RIGHT OUTER JOIN','FULL OUTER JOIN','NOT IN','IS NOT','IS NULL','NOT NULL'];

function tokenizeSQL(sql) {
  const tokens = [];
  let i = 0;
  const n = sql.length;
  while (i < n) {
    const c = sql[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '-' && sql[i + 1] === '-') {
      const end = sql.indexOf('\n', i);
      const stop = end === -1 ? n : end;
      tokens.push({ type: 'comment', text: sql.slice(i, stop) });
      i = stop;
      continue;
    }
    if (c === '/' && sql[i + 1] === '*') {
      const end = sql.indexOf('*/', i + 2);
      if (end === -1) throw new Error('Unterminated block comment (missing */)');
      tokens.push({ type: 'comment', text: sql.slice(i, end + 2) });
      i = end + 2;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      while (j < n) {
        if (sql[j] === c) {
          if (c === "'" && sql[j + 1] === "'") { j += 2; continue; } // escaped '' inside string
          break;
        }
        j++;
      }
      if (j >= n) throw new Error('Unterminated quoted string in SQL');
      tokens.push({ type: 'literal', text: sql.slice(i, j + 1) });
      i = j + 1;
      continue;
    }
    if (c === '[') {
      const end = sql.indexOf(']', i);
      if (end === -1) throw new Error('Unterminated [identifier] in SQL');
      tokens.push({ type: 'literal', text: sql.slice(i, end + 1) });
      i = end + 1;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_.$]/.test(sql[j])) j++;
      tokens.push({ type: 'word', text: sql.slice(i, j) });
      i = j;
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < n && /[0-9.aefAEFxX+-]/.test(sql[j]) && /[0-9a-fA-F.xX]/.test(sql[j])) j++;
      tokens.push({ type: 'word', text: sql.slice(i, j) });
      i = j;
      continue;
    }
    tokens.push({ type: 'punct', text: c });
    i++;
  }
  // merge multi-word phrases so "GROUP BY" stays together
  const merged = [];
  for (let k = 0; k < tokens.length; k++) {
    const t = tokens[k];
    if (t.type === 'word' && k + 1 < tokens.length && tokens[k + 1].type === 'word') {
      const pair = (t.text + ' ' + tokens[k + 1].text).toUpperCase();
      if (SQL_PHRASES.includes(pair)) {
        merged.push({ type: 'phrase', text: t.text + ' ' + tokens[k + 1].text });
        k++;
        continue;
      }
    }
    merged.push(t);
  }
  return merged;
}

function formatSQLQuery(sql, indentSize) {
  if (!sql.trim()) throw new Error('Input is empty — paste a SQL query to format.');
  const tokens = tokenizeSQL(sql);
  const MAJOR = new Set(['SELECT','FROM','WHERE','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','UNION ALL','UNION','INSERT INTO','VALUES','UPDATE','SET','DELETE','RETURNING']);
  const JOINS = new Set(['JOIN','INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL JOIN','CROSS JOIN','LEFT OUTER JOIN','RIGHT OUTER JOIN','FULL OUTER JOIN']);
  const lines = [];
  let line = '';
  let lineIndent = 0;   // indent of the line currently being built
  let nextCont = 0;    // continuation offset applied to the NEXT line that starts
  let clauseIndent = 0; // base indent (grows inside subqueries)
  const indentStack = [];
  const nl = () => {
    if (line.trim() !== '') lines.push(' '.repeat(lineIndent) + line.trim());
    line = '';
  };
  const append = (txt) => {
    if (line.trim() === '') lineIndent = clauseIndent + nextCont;
    line += (line.trim() === '' ? '' : ' ') + txt;
  };
  const breakClause = (txt) => { nl(); nextCont = 0; append(txt); };
  const breakCont = (txt) => { nl(); nextCont = indentSize; append(txt); };

  tokens.forEach((t) => {
    const upper = t.text.toUpperCase();
    if (t.type === 'comment') { nl(); lines.push(' '.repeat(clauseIndent) + t.text); return; }
    if (t.text === '(') {
      nl();
      indentStack.push(clauseIndent);
      clauseIndent += indentSize;
      nextCont = 0;
      append('(');
      return;
    }
    if (t.text === ')') {
      nl();
      if (indentStack.length) clauseIndent = indentStack.pop();
      nextCont = 0;
      append(')');
      return;
    }
    if (t.text === ',') {
      line = line.replace(/\s+$/, '') + ',';
      nl();
      nextCont = indentSize;
      return;
    }
    if (t.text === ';') { line = line.replace(/\s+$/, '') + ';'; nl(); nextCont = 0; return; }
    if ((t.type === 'phrase' || t.type === 'word') && MAJOR.has(upper)) { breakClause(upper); return; }
    if ((t.type === 'phrase' || t.type === 'word') && JOINS.has(upper)) { breakClause(upper); return; }
    if (t.type === 'word' && (upper === 'AND' || upper === 'OR' || upper === 'ON')) { breakCont(upper); return; }
    if (t.type === 'word' && SQL_KEYWORDS.has(upper)) { append(upper); return; }
    append(t.text);
  });
  nl();
  return lines.join('\n');
}

// ------------------------------------------------------------
// COMPONENTS
// ------------------------------------------------------------

// --- JSON VALIDATOR ---
function JSONValidator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const { copy, toast, clearToast } = useCopy();

  const validate = () => {
    if (!input.trim()) { setResult({ ok: false, error: 'Input is empty — paste some JSON to validate.' }); return; }
    const error = jsonValidationError(input);
    if (error) { setResult({ ok: false, error }); return; }
    setResult({ ok: true, summary: jsonSummary(input) });
  };
  const clear = () => { setInput(''); setResult(null); };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">JSON Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder='{"name":"FreeToolKit","version":"1.0"}' style={{ fontFamily: 'monospace', fontSize: 13 }} />
      </div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={validate}>Validate JSON</button>
        <button className="btn btn-secondary" onClick={clear}>Clear</button>
        {input && <button className="copy-btn" onClick={() => copy(input)}>📋 Copy</button>}
      </div>
      {result && (
        result.ok ? (
          <div>
            <div style={{ color: '#10b981', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#ecfdf5', borderRadius: 8, fontWeight: 600 }}>
              ✅ Valid JSON — your syntax is correct.
            </div>
            <div className="stat-grid">
              <div className="stat-card"><div className="stat-card-num" style={{ fontSize: 15 }}>{result.summary.type}</div><div className="stat-card-label">Root Type</div></div>
              <div className="stat-card"><div className="stat-card-num">{result.summary.count}</div><div className="stat-card-label">{result.summary.countLabel}</div></div>
              <div className="stat-card"><div className="stat-card-num">{result.summary.size}</div><div className="stat-card-label">Size (bytes)</div></div>
            </div>
          </div>
        ) : (
          <div style={{ color: '#ef4444', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#fff1f2', borderRadius: 8 }}>
            ⚠️ {result.error}
          </div>
        )
      )}
    </div>
  );
}

// --- HTML FORMATTER ---
function HTMLFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [indent, setIndent] = useState(2);
  const { copy, toast, clearToast } = useCopy();

  const run = () => {
    try { setOutput(formatHTMLSource(input, indent)); setErr(''); }
    catch (e) { setErr(e.message); setOutput(''); }
  };
  const clear = () => { setInput(''); setOutput(''); setErr(''); };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">HTML Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'<div class="card"><h2>Hello</h2><p>World</p></div>'} style={{ fontFamily: 'monospace', fontSize: 13 }} />
      </div>
      <div className="row">
        <div className="form-group"><label className="label">Indentation</label>
          <select value={indent} onChange={e => setIndent(+e.target.value)}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>
      </div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={run}>Format / Beautify</button>
        <button className="btn btn-secondary" onClick={clear}>Clear</button>
        {output && <button className="copy-btn" onClick={() => copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{ color: '#ef4444', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#fff1f2', borderRadius: 8 }}>⚠️ {err}</div>}
      {output && <div className="result-box" style={{ fontFamily: 'monospace', fontSize: 12, whiteSpace: 'pre-wrap', maxHeight: 360, overflow: 'auto' }}>{output}</div>}
    </div>
  );
}

// --- CSS MINIFIER ---
function CSSMinifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [stats, setStats] = useState(null);
  const { copy, toast, clearToast } = useCopy();

  const run = () => {
    try {
      const min = minifyCSSSource(input);
      setOutput(min);
      setErr('');
      const before = new Blob([input]).size;
      const after = new Blob([min]).size;
      setStats({ before, after, saved: before > 0 ? Math.max(0, Math.round((1 - after / before) * 100)) : 0 });
    } catch (e) { setErr(e.message); setOutput(''); setStats(null); }
  };
  const clear = () => { setInput(''); setOutput(''); setErr(''); setStats(null); };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">CSS Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'/* comment */\n.card {\n  color: #333;\n  margin: 0 auto;\n}'} style={{ fontFamily: 'monospace', fontSize: 13 }} />
      </div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={run}>Minify CSS</button>
        <button className="btn btn-secondary" onClick={clear}>Clear</button>
        {output && <button className="copy-btn" onClick={() => copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{ color: '#ef4444', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#fff1f2', borderRadius: 8 }}>⚠️ {err}</div>}
      {stats && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num">{stats.before}</div><div className="stat-card-label">Original (bytes)</div></div>
          <div className="stat-card"><div className="stat-card-num">{stats.after}</div><div className="stat-card-label">Minified (bytes)</div></div>
          <div className="stat-card"><div className="stat-card-num">{stats.saved}%</div><div className="stat-card-label">Size Reduced</div></div>
        </div>
      )}
      {output && <div className="result-box" style={{ fontFamily: 'monospace', fontSize: 12, wordBreak: 'break-all', maxHeight: 320, overflow: 'auto' }}>{output}</div>}
    </div>
  );
}

// --- JAVASCRIPT MINIFIER ---
function JSMinifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [stats, setStats] = useState(null);
  const { copy, toast, clearToast } = useCopy();

  const run = () => {
    try {
      const min = minifyJSSource(input);
      setOutput(min);
      setErr('');
      const before = new Blob([input]).size;
      const after = new Blob([min]).size;
      setStats({ before, after, saved: before > 0 ? Math.max(0, Math.round((1 - after / before) * 100)) : 0 });
    } catch (e) { setErr(e.message); setOutput(''); setStats(null); }
  };
  const clear = () => { setInput(''); setOutput(''); setErr(''); setStats(null); };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">JavaScript Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'// a comment\nfunction greet(name) {\n  const msg = `Hello, ${name}`;\n  return msg;\n}'} style={{ fontFamily: 'monospace', fontSize: 13 }} />
      </div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={run}>Minify JS</button>
        <button className="btn btn-secondary" onClick={clear}>Clear</button>
        {output && <button className="copy-btn" onClick={() => copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{ color: '#ef4444', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#fff1f2', borderRadius: 8 }}>⚠️ {err}</div>}
      {stats && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num">{stats.before}</div><div className="stat-card-label">Original (bytes)</div></div>
          <div className="stat-card"><div className="stat-card-num">{stats.after}</div><div className="stat-card-label">Minified (bytes)</div></div>
          <div className="stat-card"><div className="stat-card-num">{stats.saved}%</div><div className="stat-card-label">Size Reduced</div></div>
        </div>
      )}
      <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 10 }}>
        Safe mode: comments, indentation and blank lines are removed while line breaks are preserved, so your code behavior never changes.
      </div>
      {output && <div className="result-box" style={{ fontFamily: 'monospace', fontSize: 12, whiteSpace: 'pre-wrap', maxHeight: 320, overflow: 'auto' }}>{output}</div>}
    </div>
  );
}

// --- SQL FORMATTER ---
function SQLFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [indent, setIndent] = useState(2);
  const { copy, toast, clearToast } = useCopy();

  const run = () => {
    try { setOutput(formatSQLQuery(input, indent)); setErr(''); }
    catch (e) { setErr(e.message); setOutput(''); }
  };
  const clear = () => { setInput(''); setOutput(''); setErr(''); };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">SQL Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'select u.id, u.name from users u join orders o on o.user_id = u.id where o.total > 100 and u.active = 1 order by u.name'} style={{ fontFamily: 'monospace', fontSize: 13 }} />
      </div>
      <div className="row">
        <div className="form-group"><label className="label">Indentation</label>
          <select value={indent} onChange={e => setIndent(+e.target.value)}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>
      </div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={run}>Format SQL</button>
        <button className="btn btn-secondary" onClick={clear}>Clear</button>
        {output && <button className="copy-btn" onClick={() => copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{ color: '#ef4444', fontSize: 13, marginTop: 12, padding: '10px 14px', background: '#fff1f2', borderRadius: 8 }}>⚠️ {err}</div>}
      {output && <div className="result-box" style={{ fontFamily: 'monospace', fontSize: 12, whiteSpace: 'pre-wrap', maxHeight: 360, overflow: 'auto' }}>{output}</div>}
    </div>
  );
}

// --- HTML PREVIEWER (sandboxed iframe) ---
function HTMLPreviewer() {
  const SAMPLE = '<div style="font-family:sans-serif;max-width:420px;margin:40px auto;padding:24px;border:2px solid #6366f1;border-radius:12px">\n  <h1 style="color:#6366f1">Hello, FreeToolKit!</h1>\n  <p>Edit the HTML on the left and watch this live preview update.</p>\n  <button onclick="alert(\'Scripts are blocked unless enabled below\')">Try me</button>\n</div>';
  const [html, setHtml] = useState(SAMPLE);
  const [srcDoc, setSrcDoc] = useState('');
  const [live, setLive] = useState(true);
  const [allowScripts, setAllowScripts] = useState(false);
  const { copy, toast, clearToast } = useCopy();

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => setSrcDoc(html), 400);
    return () => clearTimeout(t);
  }, [html, live]);

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="form-group">
          <label className="label">HTML Input</label>
          <textarea value={html} onChange={e => setHtml(e.target.value)} style={{ minHeight: 320, fontFamily: 'monospace', fontSize: 13 }} />
        </div>
        <div className="form-group">
          <label className="label">Live Preview</label>
          <iframe
            title="HTML preview"
            sandbox={allowScripts ? 'allow-scripts' : ''}
            srcDoc={srcDoc}
            style={{ width: '100%', minHeight: 320, border: '1.5px solid var(--border)', borderRadius: 10, background: 'white' }}
          />
        </div>
      </div>
      <div className="flex gap-8 mt-12" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="btn btn-primary" onClick={() => setSrcDoc(html)}>Run Preview</button>
        <button className="btn btn-secondary" onClick={() => setLive(l => !l)}>{live ? 'Pause Live' : 'Resume Live'}</button>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)', cursor: 'pointer' }}>
          <input type="checkbox" checked={allowScripts} onChange={e => setAllowScripts(e.target.checked)} /> Allow scripts (less safe)
        </label>
        <button className="btn btn-secondary" onClick={() => setHtml(SAMPLE)}>Load Sample</button>
        <button className="btn btn-ghost" onClick={() => { setHtml(''); setSrcDoc(''); }}>Clear</button>
        <button className="copy-btn" onClick={() => copy(html)}>📋 Copy</button>
      </div>
      <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 10 }}>
        The preview renders inside a sandboxed iframe. Scripts stay disabled unless you explicitly enable them above.
      </div>
    </div>
  );
}
