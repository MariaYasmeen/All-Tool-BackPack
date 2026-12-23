// ============================================================
// IMAGE TOOL COMPONENTS
// ============================================================

function ImageCompressor() {
  const [original, setOriginal] = useState(null);
  const [quality, setQuality] = useState(75);
  const [compressed, setCompressed] = useState(null);
  const canvasRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setOriginal({ src: ev.target.result, size: (file.size/1024).toFixed(1), name: file.name });
    reader.readAsDataURL(file);
    setCompressed(null);
  };

  const compress = () => {
    if (!original) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg', quality / 100);
      const bytes = Math.round(dataUrl.length * 0.75 / 1024);
      setCompressed({ src: dataUrl, size: bytes });
    };
    img.src = original.src;
  };

  return (
    <div className="tool-panel">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 16 }}
        onClick={() => document.getElementById('img-compress-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>🗜️</div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{original ? original.name : 'Upload an image to compress'}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>JPG, PNG, WEBP supported</div>
        <input id="img-compress-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>
      {original && (
        <>
          <div className="form-group">
            <label className="label">Quality: {quality}%</label>
            <input type="range" min={10} max={100} value={quality} onChange={e => setQuality(+e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={compress}>🗜️ Compress Image</button>
          <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div className="label">Original ({original.size} KB)</div>
              <img src={original.src} alt="Original" style={{ width: '100%', borderRadius: 10, border: '1px solid var(--border)' }} />
            </div>
            {compressed && (
              <div style={{ flex: 1, minWidth: 200 }}>
                <div className="label">Compressed (~{compressed.size} KB)</div>
                <img src={compressed.src} alt="Compressed" style={{ width: '100%', borderRadius: 10, border: '1px solid var(--border)' }} />
                <a href={compressed.src} download="compressed.jpg" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: 8, textDecoration: 'none' }}>⬇ Download</a>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function ImageResize() {
  const [original, setOriginal] = useState(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [keep, setKeep] = useState(true);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const canvasRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => { setOrigW(img.width); setOrigH(img.height); setWidth(img.width); setHeight(img.height); };
      img.src = ev.target.result;
      setOriginal({ src: ev.target.result, name: file.name });
    };
    reader.readAsDataURL(file);
  };

  const onWidthChange = (w) => {
    setWidth(w);
    if (keep && origW) setHeight(Math.round((w / origW) * origH));
  };
  const onHeightChange = (h) => {
    setHeight(h);
    if (keep && origH) setWidth(Math.round((h / origH) * origW));
  };

  const [result, setResult] = useState(null);
  const resize = () => {
    if (!original) return;
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current;
      c.width = width; c.height = height;
      c.getContext('2d').drawImage(img, 0, 0, width, height);
      setResult(c.toDataURL('image/png'));
    };
    img.src = original.src;
  };

  return (
    <div className="tool-panel">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 16 }}
        onClick={() => document.getElementById('img-resize-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>📐</div>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{original ? original.name : 'Upload image to resize'}</div>
        <input id="img-resize-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>
      {original && (
        <>
          <div className="row">
            <div className="form-group"><label className="label">Width (px)</label><input type="number" value={width} onChange={e => onWidthChange(+e.target.value)} min={1} /></div>
            <div className="form-group"><label className="label">Height (px)</label><input type="number" value={height} onChange={e => onHeightChange(+e.target.value)} min={1} /></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, fontSize: 13 }}>
            <input type="checkbox" id="keep-ratio" checked={keep} onChange={e => setKeep(e.target.checked)} />
            <label htmlFor="keep-ratio" style={{ cursor: 'pointer' }}>Maintain aspect ratio</label>
          </div>
          <button className="btn btn-primary" onClick={resize}>📐 Resize Image</button>
          {result && (
            <div style={{ marginTop: 16 }}>
              <img src={result} alt="Resized" style={{ width: '100%', borderRadius: 10, border: '1px solid var(--border)', maxHeight: 300, objectFit: 'contain' }} />
              <a href={result} download="resized.png" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: 8, textDecoration: 'none' }}>⬇ Download Resized Image</a>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ImageCrop() {
  return <ComingSoon name="Image Cropper" note="Upload an image and drag to select the crop area." />;
}

function ImageConvert() {
  const [original, setOriginal] = useState(null);
  const [format, setFormat] = useState('image/png');
  const [result, setResult] = useState(null);
  const canvasRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setOriginal({ src: ev.target.result, name: file.name });
    reader.readAsDataURL(file);
    setResult(null);
  };

  const convert = () => {
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current;
      c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp';
      setResult({ src: c.toDataURL(format), ext });
    };
    img.src = original.src;
  };

  return (
    <div className="tool-panel">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 16 }}
        onClick={() => document.getElementById('img-conv-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>🔄</div>
        <div style={{ fontWeight: 600 }}>{original ? original.name : 'Upload image to convert'}</div>
        <input id="img-conv-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>
      {original && (
        <>
          <div className="form-group">
            <label className="label">Convert to format</label>
            <select value={format} onChange={e => { setFormat(e.target.value); setResult(null); }}>
              <option value="image/png">PNG</option>
              <option value="image/jpeg">JPG</option>
              <option value="image/webp">WEBP</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={convert}>🔄 Convert Image</button>
          {result && (
            <a href={result.src} download={`converted.${result.ext}`} className="btn btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: 12, textDecoration: 'none' }}>
              ⬇ Download .{result.ext}
            </a>
          )}
        </>
      )}
    </div>
  );
}

function ImageToPDF() {
  return <ComingSoon name="Image to PDF" note="Upload one or multiple images and combine them into a single PDF." />;
}

function ImageRotate() {
  const [original, setOriginal] = useState(null);
  const [angle, setAngle] = useState(0);
  const [result, setResult] = useState(null);
  const canvasRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setOriginal({ src: ev.target.result, name: file.name });
    reader.readAsDataURL(file);
    setResult(null);
  };

  const rotate = (deg) => {
    const newAngle = (angle + deg + 360) % 360;
    setAngle(newAngle);
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current;
      const rad = (newAngle * Math.PI) / 180;
      const sin = Math.abs(Math.sin(rad)); const cos = Math.abs(Math.cos(rad));
      c.width = img.height * sin + img.width * cos;
      c.height = img.height * cos + img.width * sin;
      const ctx = c.getContext('2d');
      ctx.translate(c.width / 2, c.height / 2);
      ctx.rotate(rad);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      setResult(c.toDataURL('image/png'));
    };
    img.src = original.src;
  };

  return (
    <div className="tool-panel">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 16 }}
        onClick={() => document.getElementById('img-rot-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>🔃</div>
        <div style={{ fontWeight: 600 }}>{original ? original.name : 'Upload image to rotate'}</div>
        <input id="img-rot-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>
      {original && (
        <>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            <button className="btn btn-secondary" onClick={() => rotate(-90)}>↺ Rotate Left 90°</button>
            <button className="btn btn-secondary" onClick={() => rotate(90)}>↻ Rotate Right 90°</button>
            <button className="btn btn-secondary" onClick={() => rotate(180)}>↕ Flip 180°</button>
          </div>
          <img src={result || original.src} alt="Preview" style={{ width: '100%', maxHeight: 280, objectFit: 'contain', borderRadius: 10, border: '1px solid var(--border)' }} />
          {result && (
            <a href={result} download="rotated.png" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: 8, textDecoration: 'none' }}>⬇ Download</a>
          )}
        </>
      )}
    </div>
  );
}

function WatermarkAdder() {
  return <ComingSoon name="Watermark Adder" note="Upload an image and add a custom text watermark with adjustable opacity and position." />;
}

function ColorExtractor() {
  const [src, setSrc] = useState(null);
  const [colors, setColors] = useState([]);
  const canvasRef = useRef();
  const { copy, toast, clearToast } = useCopy();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setSrc(ev.target.result); setColors([]); };
    reader.readAsDataURL(file);
  };

  const extract = () => {
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current;
      c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      const ctx = c.getContext('2d');
      const samplePoints = 12;
      const extracted = [];
      for (let i = 0; i < samplePoints; i++) {
        const x = Math.floor((img.width / samplePoints) * i + img.width / samplePoints / 2);
        const y = Math.floor(img.height / 2);
        const px = ctx.getImageData(x, y, 1, 1).data;
        const hex = '#' + [px[0], px[1], px[2]].map(v => v.toString(16).padStart(2, '0')).join('');
        if (!extracted.includes(hex)) extracted.push(hex);
      }
      setColors(extracted.slice(0, 8));
    };
    img.src = src;
  };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div style={{ border: '2px dashed var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--bg)', marginBottom: 16 }}
        onClick={() => document.getElementById('img-color-input').click()}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>🎨</div>
        <div style={{ fontWeight: 600 }}>{src ? 'Image uploaded' : 'Upload image to extract colors'}</div>
        <input id="img-color-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>
      {src && (
        <>
          <img src={src} alt="Preview" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--border)', marginBottom: 12 }} />
          <button className="btn btn-primary" onClick={extract}>🎨 Extract Colors</button>
          {colors.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 16 }}>
              {colors.map((c, i) => (
                <div key={i} style={{ cursor: 'pointer', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)' }} onClick={() => copy(c, 'Color copied!')}>
                  <div style={{ height: 56, background: c }} />
                  <div style={{ padding: '6px', textAlign: 'center', fontFamily: 'monospace', fontSize: 11, background: 'white', fontWeight: 600 }}>{c.toUpperCase()}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
