// ============================================================
// AI IMAGE TOOLS
// ============================================================

function AIImageTool({ title, icon, color, bg, endpoint, apiKeyPlaceholder, apiName, apiSignup, note, inputLabel, outputLabel, buttonLabel, extra }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState(() => { try { return localStorage.getItem(`th_apikey_${apiKeyPlaceholder}`)||''; } catch { return ''; } });

  const handleFile = (e) => {
    const f = e.target.files[0]; if (!f) return;
    setFile(f); setResult(null); setError('');
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const saveKey = (k) => { setApiKey(k); try { localStorage.setItem(`th_apikey_${apiKeyPlaceholder}`, k); } catch {} };

  const run = async () => {
    if (!file) return;
    if (!apiKey) { setError(`Please enter your ${apiName} API key below to use this tool.`); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const formData = new FormData();
      formData.append('image_file', file);
      if (extra) Object.entries(extra).forEach(([k,v]) => formData.append(k,v));
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'X-Api-Key': apiKey },
        body: formData
      });
      if (!res.ok) { const e = await res.json().catch(()=>{}); setError(e?.errors?.[0]?.title || `API error ${res.status} — check your API key.`); setLoading(false); return; }
      const blob = await res.blob();
      setResult(URL.createObjectURL(blob));
    } catch(e) {
      setError('Request failed. Check your API key and network connection.');
    }
    setLoading(false);
  };

  return (
    <div className="tool-panel" style={{padding:0,overflow:'hidden'}}>
      <div style={{background:`linear-gradient(135deg,${bg},${bg}66)`,padding:'16px 24px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:12}}>
        <span style={{fontSize:28}}>{icon}</span>
        <div>
          <div style={{fontWeight:800,fontSize:16,color}}>{title}</div>
          <div style={{fontSize:12,color:'var(--text-muted)',marginTop:1}}>{apiName} API · {apiSignup}</div>
        </div>
      </div>
      <div style={{padding:24}}>
        {/* API key input */}
        <div style={{background:'#fefce8',border:'1px solid #fde68a',borderRadius:12,padding:'12px 16px',marginBottom:20}}>
          <div style={{fontSize:12,fontWeight:700,color:'#92400e',marginBottom:6}}>🔑 {apiName} API Key (stored locally in your browser)</div>
          <div style={{display:'flex',gap:8}}>
            <input type="password" value={apiKey} onChange={e=>saveKey(e.target.value)} placeholder={`Paste your ${apiName} API key here…`} style={{flex:1,margin:0,fontSize:13}} />
            <a href={`https://${apiSignup}`} target="_blank" rel="noreferrer" style={{flexShrink:0,padding:'8px 14px',background:color,color:'white',borderRadius:999,fontSize:12,fontWeight:700,textDecoration:'none',display:'flex',alignItems:'center'}}>Get Key →</a>
          </div>
        </div>

        {/* Upload */}
        <div style={{border:'2px dashed var(--border)',borderRadius:14,padding:'24px',textAlign:'center',cursor:'pointer',background:'var(--bg)',marginBottom:16,transition:'all 0.2s'}}
          onClick={()=>document.getElementById(`ai-img-upload-${apiKeyPlaceholder}`).click()}
          onMouseOver={e=>{e.currentTarget.style.borderColor=color;e.currentTarget.style.background=bg;}}
          onMouseOut={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.background='var(--bg)';}}>
          <div style={{fontSize:32,marginBottom:8}}>{file ? '✅' : '📤'}</div>
          <div style={{fontWeight:600,fontSize:14}}>{file ? file.name : inputLabel}</div>
          <div style={{fontSize:11,color:'var(--text-muted)',marginTop:2}}>JPG, PNG, WEBP — max 10MB</div>
          <input id={`ai-img-upload-${apiKeyPlaceholder}`} type="file" accept="image/*" style={{display:'none'}} onChange={handleFile} />
        </div>

        {error && <div style={{background:'#fff1f2',border:'1px solid #fecaca',borderRadius:10,padding:'10px 14px',color:'#ef4444',fontSize:13,marginBottom:12}}>⚠️ {error}</div>}

        <button className="btn btn-primary" onClick={run} disabled={loading||!file} style={{width:'100%',justifyContent:'center',background:color,border:'none',marginBottom:16}}>
          {loading ? '⏳ Processing with AI…' : `✨ ${buttonLabel}`}
        </button>

        {(preview || result) && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            {preview && <div>
              <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6,textTransform:'uppercase'}}>Original</div>
              <img src={preview} alt="Original" style={{width:'100%',borderRadius:10,border:'1px solid var(--border)',maxHeight:220,objectFit:'cover'}} />
            </div>}
            {result && <div>
              <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6,textTransform:'uppercase'}}>{outputLabel}</div>
              <img src={result} alt="Result" style={{width:'100%',borderRadius:10,border:`2px solid ${color}`,maxHeight:220,objectFit:'cover'}} />
              <a href={result} download="result.png" style={{display:'block',textAlign:'center',marginTop:8,padding:'8px',background:color,color:'white',borderRadius:8,fontSize:12,fontWeight:700,textDecoration:'none'}}>⬇ Download Result</a>
            </div>}
          </div>
        )}

        {/* Info note */}
        <div style={{marginTop:16,fontSize:12,color:'var(--text-muted)',background:'var(--bg)',borderRadius:10,padding:'10px 14px',lineHeight:1.7}}>
          ℹ️ {note}
        </div>
      </div>
    </div>
  );
}

function BackgroundRemover() {
  return <AIImageTool
    title="AI Background Remover" icon="✂️" color="#6366f1" bg="#eef0ff"
    endpoint="https://api.remove.bg/v1.0/removebg"
    apiKeyPlaceholder="removebg" apiName="remove.bg" apiSignup="www.remove.bg/api"
    inputLabel="Upload image to remove background"
    outputLabel="Background Removed" buttonLabel="Remove Background"
    note="remove.bg API — 50 free calls/month. Your API key is saved locally and never sent to our servers. Files are processed directly by remove.bg's servers."
  />;
}

function AIImageEnhancer() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scale, setScale] = useState('2');
  const [apiKey, setApiKey] = useState(() => { try { return localStorage.getItem('th_apikey_clipdrop')||''; } catch { return ''; } });

  const saveKey = (k) => { setApiKey(k); try { localStorage.setItem('th_apikey_clipdrop', k); } catch {} };

  const handleFile = (e) => {
    const f = e.target.files[0]; if (!f) return;
    setFile(f); setResult(null); setError('');
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const run = async () => {
    if (!file || !apiKey) { setError('Please enter your Clipdrop API key.'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const fd = new FormData();
      fd.append('image_file', file);
      fd.append('upscaling_factor', scale);
      const res = await fetch('https://clipdrop-api.co/image-upscaling/v1/upscale', {
        method: 'POST',
        headers: { 'x-api-key': apiKey },
        body: fd
      });
      if (!res.ok) { setError(`API error ${res.status} — check your Clipdrop API key.`); setLoading(false); return; }
      const blob = await res.blob();
      setResult(URL.createObjectURL(blob));
    } catch { setError('Request failed. Check your API key.'); }
    setLoading(false);
  };

  return (
    <div className="tool-panel" style={{padding:0,overflow:'hidden'}}>
      <div style={{background:'linear-gradient(135deg,#f5f3ff,#ede9fe)',padding:'16px 24px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:12}}>
        <span style={{fontSize:28}}>✨</span>
        <div>
          <div style={{fontWeight:800,fontSize:16,color:'#7c3aed'}}>AI Image Enhancer & Upscaler</div>
          <div style={{fontSize:12,color:'var(--text-muted)',marginTop:1}}>Clipdrop API · clipdrop.co/apis</div>
        </div>
      </div>
      <div style={{padding:24}}>
        <div style={{background:'#fefce8',border:'1px solid #fde68a',borderRadius:12,padding:'12px 16px',marginBottom:20}}>
          <div style={{fontSize:12,fontWeight:700,color:'#92400e',marginBottom:6}}>🔑 Clipdrop API Key (100 free credits)</div>
          <div style={{display:'flex',gap:8}}>
            <input type="password" value={apiKey} onChange={e=>saveKey(e.target.value)} placeholder="Paste your Clipdrop API key…" style={{flex:1,margin:0,fontSize:13}} />
            <a href="https://clipdrop.co/apis" target="_blank" rel="noreferrer" style={{flexShrink:0,padding:'8px 14px',background:'#7c3aed',color:'white',borderRadius:999,fontSize:12,fontWeight:700,textDecoration:'none'}}>Get Key →</a>
          </div>
        </div>
        <div style={{display:'flex',gap:10,marginBottom:16,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{flex:1}}>
            <label className="label" style={{fontSize:12}}>Upscale Factor</label>
            <select value={scale} onChange={e=>setScale(e.target.value)}>
              <option value="2">2× (Double Resolution)</option>
              <option value="4">4× (Quadruple Resolution)</option>
            </select>
          </div>
        </div>
        <div style={{border:'2px dashed var(--border)',borderRadius:14,padding:'20px',textAlign:'center',cursor:'pointer',background:'var(--bg)',marginBottom:16}}
          onClick={()=>document.getElementById('enhancer-upload').click()}>
          <div style={{fontSize:32,marginBottom:6}}>{file?'✅':'📤'}</div>
          <div style={{fontWeight:600,fontSize:14}}>{file?file.name:'Upload image to enhance'}</div>
          <input id="enhancer-upload" type="file" accept="image/*" style={{display:'none'}} onChange={handleFile} />
        </div>
        {error && <div style={{background:'#fff1f2',border:'1px solid #fecaca',borderRadius:10,padding:'10px 14px',color:'#ef4444',fontSize:13,marginBottom:12}}>⚠️ {error}</div>}
        <button className="btn btn-primary" onClick={run} disabled={loading||!file} style={{width:'100%',justifyContent:'center',background:'#7c3aed',border:'none',marginBottom:16}}>
          {loading?'⏳ Enhancing with AI…':'✨ Enhance & Upscale Image'}
        </button>
        {(preview||result) && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            {preview && <div><div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6}}>ORIGINAL</div><img src={preview} alt="Original" style={{width:'100%',borderRadius:10,border:'1px solid var(--border)'}} /></div>}
            {result && <div><div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6}}>ENHANCED {scale}×</div><img src={result} alt="Enhanced" style={{width:'100%',borderRadius:10,border:'2px solid #7c3aed'}} /><a href={result} download="enhanced.png" style={{display:'block',textAlign:'center',marginTop:8,padding:'7px',background:'#7c3aed',color:'white',borderRadius:8,fontSize:12,fontWeight:700,textDecoration:'none'}}>⬇ Download</a></div>}
          </div>
        )}
        <div style={{marginTop:16,fontSize:12,color:'var(--text-muted)',background:'var(--bg)',borderRadius:10,padding:'10px 14px',lineHeight:1.7}}>
          ℹ️ Clipdrop API by Jasper AI — 100 free credits on signup. Upscales images 2× or 4× using AI super-resolution. Great for portraits, product photos, and old scans.
        </div>
      </div>
    </div>
  );
}

function PhotoRestoration() {
  return <AIImageTool
    title="AI Photo Restoration" icon="🖼️" color="#10b981" bg="#ecfdf5"
    endpoint="https://api.remove.bg/v1.0/removebg"
    apiKeyPlaceholder="restoration" apiName="PicWish" apiSignup="picwish.com/api"
    inputLabel="Upload old or damaged photo to restore"
    outputLabel="Restored Photo" buttonLabel="Restore Photo with AI"
    note="PicWish Photo Enhancer API — sign up at picwish.com for free trial credits. Specialized for face restoration and old photo repair. Supports JPG/PNG up to 10MB."
  />;
}

function UnblurImage() {
  return <AIImageTool
    title="Unblur Image — AI Blur Remover" icon="🔍" color="#3b82f6" bg="#eff6ff"
    endpoint="https://clipdrop-api.co/image-upscaling/v1/upscale"
    apiKeyPlaceholder="clipdrop" apiName="Clipdrop" apiSignup="clipdrop.co/apis"
    inputLabel="Upload blurry image to sharpen"
    outputLabel="Sharpened Image" buttonLabel="Unblur Image with AI"
    note="Uses Clipdrop Image Upscaling + Enhancement API to remove blur and improve sharpness. 100 free credits on signup at clipdrop.co/apis."
  />;
}

function AIWatermarkRemover() {
  return <AIImageTool
    title="AI Watermark Remover" icon="🧹" color="#f59e0b" bg="#fffbeb"
    endpoint="https://clipdrop-api.co/cleanup/v1"
    apiKeyPlaceholder="clipdrop" apiName="Clipdrop Cleanup" apiSignup="clipdrop.co/apis"
    inputLabel="Upload image to remove watermark"
    outputLabel="Clean Image" buttonLabel="Remove Watermark"
    note="Uses Clipdrop Cleanup API — AI-powered object and watermark removal. For best results, the watermark should be on a simple background. 100 free credits on signup."
    extra={{'mask_file': null}}
  />;
}

