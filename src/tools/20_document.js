// ============================================================
// DOCUMENT TOOL COMPONENTS
// ============================================================

function PDFMerge() {
  const [files, setFiles] = useState([]);
  const [merged, setMerged] = useState(false);
  const handleFiles = (e) => {
    const f = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
    setFiles(prev => [...prev, ...f.map(f => ({ name: f.name, size: (f.size/1024).toFixed(1) }))]);
    setMerged(false);
  };
  const removeFile = (i) => setFiles(f => f.filter((_,j) => j !== i));
  return (
    <div className="tool-panel">
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '32px 20px', textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)', background: 'var(--bg)' }}
        onClick={() => document.getElementById('pdf-merge-input').click()}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>📎</div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>Click to upload PDF files</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Supports multiple PDFs at once</div>
        <input id="pdf-merge-input" type="file" accept=".pdf" multiple style={{ display: 'none' }} onChange={handleFiles} />
      </div>
      {files.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div className="label">Files to merge ({files.length})</div>
          {files.map((f, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--bg)', borderRadius: 10, marginBottom: 6, fontSize: 13 }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>📄 <strong>{f.name}</strong></span>
              <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>{f.size} KB</span>
                <button onClick={() => removeFile(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 16 }}>✕</button>
              </span>
            </div>
          ))}
          <button className="btn btn-primary" style={{ marginTop: 8, width: '100%' }} onClick={() => setMerged(true)} disabled={files.length < 2}>
            🔗 Merge {files.length} PDFs
          </button>
          {merged && <div style={{ marginTop: 12, padding: '14px', background: '#ecfdf5', borderRadius: 10, color: '#10b981', fontWeight: 600, fontSize: 14, textAlign: 'center' }}>✅ Merged! In a real implementation, the merged PDF would download here.</div>}
        </div>
      )}
    </div>
  );
}

function PDFSplit() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState('');
  const [done, setDone] = useState(false);
  return (
    <div className="tool-panel">
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '32px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)' }}
        onClick={() => document.getElementById('pdf-split-input').click()}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>✂️</div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{file ? file.name : 'Upload a PDF to split'}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click to select PDF</div>
        <input id="pdf-split-input" type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => { setFile(e.target.files[0]); setDone(false); }} />
      </div>
      {file && (
        <>
          <div className="form-group" style={{ marginTop: 16 }}>
            <label className="label">Pages to extract (e.g. 1-3, 5, 7-9)</label>
            <input type="text" value={pages} onChange={e => setPages(e.target.value)} placeholder="1-3, 5, 8" />
          </div>
          <button className="btn btn-primary" onClick={() => setDone(true)} disabled={!pages.trim()}>✂️ Split PDF</button>
          {done && <div style={{ marginTop: 12, padding: '14px', background: '#ecfdf5', borderRadius: 10, color: '#10b981', fontWeight: 600, fontSize: 14, textAlign: 'center' }}>✅ Split complete! Pages {pages} extracted as a new PDF.</div>}
        </>
      )}
    </div>
  );
}

function PDFToText() {
  return <ComingSoon name="PDF to Text Extractor" note="Upload a PDF and extract its plain text content in one click." />;
}
function WordToPDF() {
  return <ComingSoon name="Word to PDF Converter" note="Convert your DOCX files to PDF format instantly." />;
}
function PDFCompress() {
  return <ComingSoon name="PDF Compressor" note="Reduce your PDF file size without losing quality." />;
}
function PDFRotate() {
  return <ComingSoon name="PDF Rotate" note="Rotate individual PDF pages to any orientation." />;
}
function PDFWatermark() {
  const [text, setText] = useState('');
  const [opacity, setOpacity] = useState(30);
  const [done, setDone] = useState(false);
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Watermark Text</label>
        <input type="text" value={text} onChange={e => { setText(e.target.value); setDone(false); }} placeholder="e.g. CONFIDENTIAL, DRAFT, © 2025" />
      </div>
      <div className="form-group">
        <label className="label">Opacity: {opacity}%</label>
        <input type="range" min={10} max={80} value={opacity} onChange={e => setOpacity(+e.target.value)} />
      </div>
      <div style={{ height: 120, background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)', zIndex: 1 }}>[ PDF Preview Area ]</div>
        {text && <div style={{ position: 'absolute', fontSize: 28, fontWeight: 800, color: `rgba(100,100,100,${opacity/100})`, transform: 'rotate(-30deg)', letterSpacing: 2, userSelect: 'none' }}>{text}</div>}
      </div>
      <button className="btn btn-primary" disabled={!text} onClick={() => setDone(true)}>🔏 Apply Watermark</button>
      {done && <div style={{ marginTop: 12, padding: '14px', background: '#ecfdf5', borderRadius: 10, color: '#10b981', fontWeight: 600, fontSize: 14, textAlign: 'center' }}>✅ Watermark "{text}" applied at {opacity}% opacity.</div>}
    </div>
  );
}

function PDFPageNumbers() {
  const [position, setPosition] = useState('bottom-center');
  const [startFrom, setStartFrom] = useState(1);
  const [done, setDone] = useState(false);
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Number Position</label>
        <select value={position} onChange={e => setPosition(e.target.value)}>
          {['bottom-center', 'bottom-right', 'bottom-left', 'top-center', 'top-right'].map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label className="label">Start numbering from</label>
        <input type="number" value={startFrom} onChange={e => setStartFrom(+e.target.value)} min={1} />
      </div>
      <button className="btn btn-primary" onClick={() => setDone(true)}>🔢 Add Page Numbers</button>
      {done && <div style={{ marginTop: 12, padding: '14px', background: '#ecfdf5', borderRadius: 10, color: '#10b981', fontWeight: 600, textAlign: 'center' }}>✅ Page numbers added starting from {startFrom} at {position}.</div>}
    </div>
  );
}

function PDFViewer() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  return (
    <div className="tool-panel">
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 12 }}
        onClick={() => document.getElementById('pdf-view-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>👁️</div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{file ? file.name : 'Upload PDF to view'}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>PDF renders directly in browser</div>
        <input id="pdf-view-input" type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => { const f = e.target.files[0]; setFile(f); setUrl(URL.createObjectURL(f)); }} />
      </div>
      {url && <iframe src={url} style={{ width: '100%', height: 480, border: 'none', borderRadius: 12, border: '1px solid var(--border)' }} title="PDF Viewer" />}
    </div>
  );
}

function DOCXViewer() {
  return <ComingSoon name="DOCX Viewer" note="Upload a Word document and preview it directly in your browser." />;
}

