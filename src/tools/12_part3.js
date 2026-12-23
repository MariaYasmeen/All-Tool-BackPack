// --- JSON FORMATTER ---
function JSONFormatter() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState(''); const [err, setErr] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const format = () => {
    if (!input.trim()) { setErr('Input is empty — paste some JSON first.'); setOutput(''); return; }
    try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); setErr(''); }
    catch(e) { setErr(e.message); setOutput(''); }
  };
  const minify = () => {
    if (!input.trim()) { setErr('Input is empty — paste some JSON first.'); setOutput(''); return; }
    try { setOutput(JSON.stringify(JSON.parse(input))); setErr(''); }
    catch(e) { setErr(e.message); setOutput(''); }
  };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">JSON Input</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder='{"name":"FreeToolKit","version":"1.0"}' style={{fontFamily:'monospace',fontSize:13}} /></div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={format}>Format / Beautify</button>
        <button className="btn btn-secondary" onClick={minify}>Minify</button>
        <button className="btn btn-secondary" onClick={()=>{setInput('');setOutput('');setErr('');}}>Clear</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{color:'#ef4444',fontSize:13,marginTop:12,padding:'10px 14px',background:'#fff1f2',borderRadius:8}}>⚠️ {err}</div>}
      {output && <div className="result-box" style={{fontFamily:'monospace',fontSize:12,whiteSpace:'pre-wrap',maxHeight:320,overflow:'auto'}}>{output}</div>}
    </div>
  );
}

// --- BASE64 ---
function Base64Tool() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState(''); const [err, setErr] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const encode = () => { setErr(''); if (!input.trim()) { setErr('Input is empty — enter some text to encode.'); setOutput(''); return; } try { setOutput(btoa(unescape(encodeURIComponent(input)))); } catch { setErr('Error encoding input text.'); setOutput(''); } };
  const decode = () => { setErr(''); if (!input.trim()) { setErr('Input is empty — enter a Base64 string to decode.'); setOutput(''); return; } try { setOutput(decodeURIComponent(escape(atob(input.trim())))); } catch { setErr('Invalid Base64 string — check for missing characters or spaces.'); setOutput(''); } };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">Input</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter text or Base64 string…" /></div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={encode}>Encode →</button>
        <button className="btn btn-secondary" onClick={decode}>← Decode</button>
        <button className="btn btn-secondary" onClick={()=>{setInput('');setOutput('');setErr('');}}>Clear</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{color:'#ef4444',fontSize:13,marginTop:12,padding:'10px 14px',background:'#fff1f2',borderRadius:8}}>⚠️ {err}</div>}
      {output && <div className="result-box" style={{wordBreak:'break-all'}}>{output}</div>}
    </div>
  );
}

// --- URL ENCODER ---
function URLEncoder() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState(''); const [err, setErr] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const encode = () => { setErr(''); if (!input.trim()) { setErr('Input is empty — enter a URL or text to encode.'); setOutput(''); return; } setOutput(encodeURIComponent(input)); };
  const decode = () => { setErr(''); if (!input.trim()) { setErr('Input is empty — enter an encoded string to decode.'); setOutput(''); return; } try { setOutput(decodeURIComponent(input)); } catch { setErr('Invalid URL-encoded string — it contains malformed % sequences.'); setOutput(''); } };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">Input</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter URL or text to encode/decode…" /></div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-primary" onClick={encode}>Encode</button>
        <button className="btn btn-secondary" onClick={decode}>Decode</button>
        <button className="btn btn-secondary" onClick={()=>{setInput('');setOutput('');setErr('');}}>Clear</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {err && <div style={{color:'#ef4444',fontSize:13,marginTop:12,padding:'10px 14px',background:'#fff1f2',borderRadius:8}}>⚠️ {err}</div>}
      {output && <div className="result-box" style={{wordBreak:'break-all'}}>{output}</div>}
    </div>
  );
}

// --- COLOR PICKER ---
function ColorPickerTool() {
  const [color, setColor] = useState('#6366f1');
  const [imgColors, setImgColors] = useState([]);
  const [imgSrc, setImgSrc] = useState(null);
  const canvasRef = useRef();
  const { copy, toast, clearToast } = useCopy();

  const toHex = (r,g,b) => '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
  const hexToRgb = (h) => { const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16); return {r,g,b}; };
  const toHSL = (h) => { const {r,g,b}=hexToRgb(h); const R=r/255,G=g/255,B=b/255; const mx=Math.max(R,G,B),mn=Math.min(R,G,B); let hh=0,s=0,l=(mx+mn)/2; if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);if(mx===R)hh=(G-B)/d+(G<B?6:0);else if(mx===G)hh=(B-R)/d+2;else hh=(R-G)/d+4;hh/=6;} return `hsl(${Math.round(hh*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`; };

  const handleImg = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      setImgSrc(ev.target.result);
      const img = new Image();
      img.onload = () => {
        const c = canvasRef.current;
        c.width = img.width; c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const extracted = new Set();
        const colors = [];
        const sampleGrid = 12;
        for (let sy = 0; sy < sampleGrid; sy++) {
          for (let sx = 0; sx < sampleGrid; sx++) {
            const x = Math.floor((img.width/sampleGrid)*sx + img.width/sampleGrid/2);
            const y = Math.floor((img.height/sampleGrid)*sy + img.height/sampleGrid/2);
            const px = ctx.getImageData(x,y,1,1).data;
            if (px[3] < 50) continue;
            const rr=Math.round(px[0]/32)*32, gg=Math.round(px[1]/32)*32, bb=Math.round(px[2]/32)*32;
            const hex = toHex(Math.min(255,rr),Math.min(255,gg),Math.min(255,bb));
            if (!extracted.has(hex) && hex !== '#000000') { extracted.add(hex); colors.push(hex); }
          }
        }
        setImgColors(colors.slice(0,16));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const {r,g,b} = hexToRgb(color);
  const rgb = `rgb(${r}, ${g}, ${b})`;
  const rgba = `rgba(${r}, ${g}, ${b}, 1)`;
  const hsl = toHSL(color);

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <canvas ref={canvasRef} style={{display:'none'}} />

      {/* Manual color picker */}
      <div style={{marginBottom:20}}>
        <label className="label">🎨 Pick a Color Manually</label>
        <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{width:80,height:80,borderRadius:16,background:color,border:'2px solid var(--border)',cursor:'pointer',flexShrink:0,boxShadow:'0 4px 14px rgba(0,0,0,0.12)'}} onClick={()=>document.getElementById('cpicker').click()} />
          <input id="cpicker" type="color" value={color} onChange={e=>setColor(e.target.value)} style={{opacity:0,position:'absolute',pointerEvents:'none'}} />
          <div style={{flex:1,display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            {[['HEX',color],['RGB',rgb],['RGBA',rgba],['HSL',hsl]].map(([l,v])=>(
              <div key={l} style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:10,padding:'8px 12px'}}>
                <div style={{fontSize:10,fontWeight:700,color:'var(--text-muted)',marginBottom:2}}>{l}</div>
                <div style={{fontFamily:'monospace',fontSize:11,fontWeight:600,display:'flex',justifyContent:'space-between',alignItems:'center',gap:4}}>
                  <span style={{wordBreak:'break-all'}}>{v}</span>
                  <button className="copy-btn" style={{padding:'2px 6px',fontSize:10,flexShrink:0}} onClick={()=>copy(v,`${l} copied!`)}>📋</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Tints and shades */}
        <div style={{marginTop:12}}>
          <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6}}>TINTS & SHADES</div>
          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
            {[0.9,0.75,0.6,0.5,0,0.2,0.35,0.5,0.65].map((mix,i)=>{
              const isShade = i >= 4;
              const rr = isShade ? Math.floor(r*(1-mix)) : Math.floor(r+(255-r)*mix);
              const gg = isShade ? Math.floor(g*(1-mix)) : Math.floor(g+(255-g)*mix);
              const bb2 = isShade ? Math.floor(b*(1-mix)) : Math.floor(b+(255-b)*mix);
              const h2 = toHex(rr,gg,bb2);
              return <div key={i} title={h2} onClick={()=>{setColor(h2);copy(h2);}} style={{width:32,height:32,borderRadius:8,background:h2,cursor:'pointer',border:'1px solid var(--border)',transition:'transform 0.15s'}} onMouseOver={e=>e.target.style.transform='scale(1.15)'} onMouseOut={e=>e.target.style.transform='scale(1)'} />;
            })}
          </div>
        </div>
      </div>

      {/* Image upload */}
      <div style={{borderTop:'1px solid var(--border)',paddingTop:20}}>
        <label className="label">🖼️ Extract Colors from Image</label>
        <div style={{border:'2px dashed var(--border)',borderRadius:12,padding:'20px',textAlign:'center',cursor:'pointer',background:'var(--bg)',marginBottom:12}} onClick={()=>document.getElementById('img-color-upload').click()}>
          <div style={{fontSize:28,marginBottom:6}}>📷</div>
          <div style={{fontSize:13,fontWeight:500}}>{imgSrc ? 'Image loaded — click to change' : 'Upload image to extract its color palette'}</div>
          <div style={{fontSize:11,color:'var(--text-muted)',marginTop:2}}>JPG, PNG, WEBP supported</div>
          <input id="img-color-upload" type="file" accept="image/*" style={{display:'none'}} onChange={handleImg} />
        </div>
        {imgSrc && <img src={imgSrc} alt="Uploaded" style={{width:'100%',maxHeight:160,objectFit:'cover',borderRadius:10,border:'1px solid var(--border)',marginBottom:12}} />}
        {imgColors.length > 0 && (
          <>
            <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:8}}>EXTRACTED PALETTE ({imgColors.length} colors)</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(80px,1fr))',gap:8}}>
              {imgColors.map((c,i)=>(
                <div key={i} style={{cursor:'pointer',borderRadius:10,overflow:'hidden',border:'1px solid var(--border)',transition:'transform 0.15s'}} onClick={()=>{setColor(c);copy(c,'Color copied!');}} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform=''}>
                  <div style={{height:52,background:c}} />
                  <div style={{padding:'5px 6px',textAlign:'center',fontFamily:'monospace',fontSize:10,background:'var(--bg)',fontWeight:700,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span>{c.toUpperCase()}</span>
                    <span style={{fontSize:12}}>📋</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// --- LOREM IPSUM ---
function LoremIpsum() {
  const { copy, toast, clearToast } = useCopy();
  const [count, setCount] = useState(3); const [type, setType] = useState('paragraphs');
  const WORDS = ['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua','enim','ad','minim','veniam','quis','nostrud','exercitation','ullamco','laboris','nisi','aliquip','ex','ea','commodo','consequat','duis','aute','irure','in','reprehenderit','voluptate','velit','esse','cillum','fugiat','nulla','pariatur','excepteur','sint','occaecat','cupidatat','non','proident','sunt','culpa','qui','officia','deserunt','mollit','anim','id','est','laborum'];
  const word = () => WORDS[Math.floor(Math.random()*WORDS.length)];
  const sentence = () => { const n=8+Math.floor(Math.random()*10); return Array.from({length:n},word).join(' ')+'.'; };
  const paragraph = () => { const n=4+Math.floor(Math.random()*5); return Array.from({length:n},sentence).join(' '); };
  const generate = () => {
    if (type==='words') return Array.from({length:count},word).join(' ');
    if (type==='sentences') return Array.from({length:count},sentence).join(' ');
    return Array.from({length:count},paragraph).join('\n\n');
  };
  const [output, setOutput] = useState('');
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="row">
        <div className="form-group"><label className="label">Count</label><input type="number" value={count} onChange={e=>setCount(Math.max(1,+e.target.value))} min={1} max={20} /></div>
        <div className="form-group"><label className="label">Type</label>
          <select value={type} onChange={e=>setType(e.target.value)}>
            <option value="words">Words</option><option value="sentences">Sentences</option><option value="paragraphs">Paragraphs</option>
          </select>
        </div>
      </div>
      <div className="flex gap-8">
        <button className="btn btn-primary" onClick={()=>setOutput(generate())}>Generate</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {output && <div className="result-box" style={{whiteSpace:'pre-wrap',marginTop:16}}>{output}</div>}
    </div>
  );
}

// --- CSS GRADIENT GENERATOR ---
function GradientGen() {
  const PRESETS = [
    {name:'Indigo Bliss',stops:[{c:'#6366f1',a:1,pos:0},{c:'#8b5cf6',a:1,pos:100}],type:'linear',deg:135},
    {name:'Sunset',stops:[{c:'#f97316',a:1,pos:0},{c:'#ef4444',a:1,pos:50},{c:'#8b5cf6',a:1,pos:100}],type:'linear',deg:135},
    {name:'Ocean',stops:[{c:'#06b6d4',a:1,pos:0},{c:'#3b82f6',a:1,pos:100}],type:'linear',deg:180},
    {name:'Forest',stops:[{c:'#10b981',a:1,pos:0},{c:'#059669',a:1,pos:100}],type:'linear',deg:135},
    {name:'Rose',stops:[{c:'#ec4899',a:1,pos:0},{c:'#f43f5e',a:1,pos:100}],type:'linear',deg:135},
    {name:'Gold',stops:[{c:'#f59e0b',a:1,pos:0},{c:'#d97706',a:1,pos:100}],type:'linear',deg:90},
    {name:'Aurora',stops:[{c:'#06b6d4',a:1,pos:0},{c:'#8b5cf6',a:1,pos:50},{c:'#ec4899',a:1,pos:100}],type:'linear',deg:120},
    {name:'Midnight',stops:[{c:'#0f172a',a:1,pos:0},{c:'#1e3a5f',a:1,pos:100}],type:'linear',deg:180},
    {name:'Peach',stops:[{c:'#fde68a',a:1,pos:0},{c:'#fb923c',a:1,pos:100}],type:'linear',deg:135},
    {name:'Mint',stops:[{c:'#d1fae5',a:1,pos:0},{c:'#6ee7b7',a:1,pos:100}],type:'linear',deg:135},
    {name:'Radial Glow',stops:[{c:'#6366f1',a:1,pos:0},{c:'#e0e7ff',a:0,pos:100}],type:'radial',deg:0},
    {name:'Stripe',stops:[{c:'#6366f1',a:1,pos:0},{c:'#6366f1',a:1,pos:49},{c:'#8b5cf6',a:1,pos:50},{c:'#8b5cf6',a:1,pos:100}],type:'linear',deg:90},
  ];
  const [type, setType] = useState('linear');
  const [deg, setDeg] = useState(135);
  const [stops, setStops] = useState([{c:'#6366f1',a:1,pos:0},{c:'#8b5cf6',a:1,pos:100}]);
  const [fmt, setFmt] = useState('hex');
  const [showPresets, setShowPresets] = useState(true);
  const [saved, setSaved] = useState([]);
  const { copy, toast, clearToast } = useCopy();
  const canvasRef = useRef();

  const sortedStops = [...stops].sort((a,b)=>a.pos-b.pos);

  const stopCSS = (st) => {
    const r=parseInt(st.c.slice(1,3),16),g=parseInt(st.c.slice(3,5),16),b=parseInt(st.c.slice(5,7),16);
    const col = fmt==='hex'?`${st.c}${Math.round(st.a*255).toString(16).padStart(2,'0')}`
      :fmt==='rgb'?`rgb(${r},${g},${b})`
      :fmt==='rgba'?`rgba(${r},${g},${b},${st.a})`
      :`hsl(...)`;
    return `${col} ${st.pos}%`;
  };

  const gradCSS = type==='linear'
    ? `linear-gradient(${deg}deg, ${sortedStops.map(stopCSS).join(', ')})`
    : type==='radial'
    ? `radial-gradient(circle, ${sortedStops.map(stopCSS).join(', ')})`
    : `conic-gradient(from ${deg}deg, ${sortedStops.map(stopCSS).join(', ')})`;

  const fullCSS = `background: ${gradCSS};`;

  const addStop = () => setStops(s=>[...s,{c:'#ffffff',a:1,pos:50}]);
  const removeStop = (i) => { if (stops.length<=2) return; setStops(s=>s.filter((_,j)=>j!==i)); };
  const updateStop = (i,k,v) => setStops(s=>s.map((x,j)=>j===i?{...x,[k]:v}:x));

  const applyPreset = (p) => { setType(p.type); setDeg(p.deg); setStops(p.stops.map(s=>({...s}))); };
  const saveCustom = () => { setSaved(s=>[{name:`Custom ${s.length+1}`,stops:[...stops],type,deg},...s]); };

  const importFromImage = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const c = canvasRef.current;
        c.width = img.width; c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const newStops = [];
        for (let i=0;i<5;i++) {
          const x = Math.floor((img.width/4)*i);
          const px = ctx.getImageData(x, Math.floor(img.height/2), 1, 1).data;
          const hex = '#'+[px[0],px[1],px[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
          newStops.push({c:hex,a:1,pos:Math.round(i*25)});
        }
        setStops(newStops);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="tool-panel" style={{padding:0}}>
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <canvas ref={canvasRef} style={{display:'none'}} />

      {/* Live Preview */}
      <div style={{height:180,background:gradCSS,borderRadius:'16px 16px 0 0',border:'1px solid var(--border)',position:'relative'}}>
        <div style={{position:'absolute',bottom:12,right:12,background:'rgba(0,0,0,0.4)',color:'white',borderRadius:8,padding:'4px 12px',fontSize:12,fontWeight:600,backdropFilter:'blur(6px)'}}>Live Preview</div>
      </div>

      <div style={{padding:24}}>
        {/* Type + Direction row */}
        <div style={{display:'flex',gap:8,marginBottom:16,flexWrap:'wrap',alignItems:'center'}}>
          <div style={{display:'flex',gap:4}}>
            {['linear','radial','conic'].map(t=>(
              <button key={t} onClick={()=>setType(t)} style={{padding:'6px 14px',borderRadius:999,fontSize:12,fontWeight:600,border:'1.5px solid var(--border)',cursor:'pointer',fontFamily:'Poppins',background:type===t?'#6366f1':'var(--bg)',color:type===t?'white':'var(--text-muted)',transition:'all 0.2s'}}>
                {t.charAt(0).toUpperCase()+t.slice(1)}
              </button>
            ))}
          </div>
          {type!=='radial' && (
            <div style={{display:'flex',alignItems:'center',gap:8,flex:1,minWidth:180}}>
              <span style={{fontSize:12,fontWeight:600,color:'var(--text-muted)',whiteSpace:'nowrap'}}>Angle: {deg}°</span>
              <input type="range" min={0} max={360} value={deg} onChange={e=>setDeg(+e.target.value)} style={{flex:1}} />
            </div>
          )}
          <div style={{display:'flex',gap:4}}>
            {['hex','rgb','rgba','hsl'].map(f=>(
              <button key={f} onClick={()=>setFmt(f)} style={{padding:'4px 10px',borderRadius:999,fontSize:11,fontWeight:600,border:'1.5px solid var(--border)',cursor:'pointer',fontFamily:'Poppins',background:fmt===f?'#8b5cf6':'var(--bg)',color:fmt===f?'white':'var(--text-muted)'}}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Color Stops */}
        <div style={{marginBottom:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
            <span className="label" style={{margin:0}}>Color Stops ({stops.length})</span>
            <button className="btn btn-secondary" style={{fontSize:12,padding:'5px 12px'}} onClick={addStop}>+ Add Stop</button>
          </div>
          {/* Stop bar preview */}
          <div style={{height:16,borderRadius:8,background:gradCSS,marginBottom:12,border:'1px solid var(--border)'}} />
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {stops.map((s,i)=>(
              <div key={i} style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
                <input type="color" value={s.c} onChange={e=>updateStop(i,'c',e.target.value)} style={{width:40,height:36,borderRadius:8,border:'1.5px solid var(--border)',cursor:'pointer',padding:2,flexShrink:0}} />
                <div style={{flex:1,minWidth:100}}>
                  <div style={{fontSize:10,fontWeight:700,color:'var(--text-muted)',marginBottom:2}}>POSITION: {s.pos}%</div>
                  <input type="range" min={0} max={100} value={s.pos} onChange={e=>updateStop(i,'pos',+e.target.value)} />
                </div>
                <div style={{width:80}}>
                  <div style={{fontSize:10,fontWeight:700,color:'var(--text-muted)',marginBottom:2}}>OPACITY: {Math.round(s.a*100)}%</div>
                  <input type="range" min={0} max={1} step={0.01} value={s.a} onChange={e=>updateStop(i,'a',+e.target.value)} />
                </div>
                <span style={{fontSize:11,fontFamily:'monospace',color:'var(--text-muted)',minWidth:60}}>{s.c}</span>
                <button onClick={()=>removeStop(i)} style={{background:'none',border:'none',cursor:'pointer',color:'#ef4444',fontSize:16,padding:'0 4px',flexShrink:0}} disabled={stops.length<=2}>✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* CSS Output */}
        <div style={{background:'#1e1b4b',borderRadius:12,padding:'14px 16px',marginBottom:16,fontFamily:'monospace',fontSize:12,color:'#c7d2fe',wordBreak:'break-all',lineHeight:1.8,position:'relative'}}>
          <div style={{color:'#818cf8',marginBottom:4,fontSize:11}}>/* CSS Output */</div>
          {fullCSS}
          <div style={{position:'absolute',top:10,right:10,display:'flex',gap:6}}>
            <button className="copy-btn" style={{background:'rgba(255,255,255,0.1)',color:'#c7d2fe',border:'1px solid rgba(255,255,255,0.2)',fontSize:11}} onClick={()=>copy(fullCSS,'CSS copied!')}>📋 Copy CSS</button>
          </div>
        </div>

        {/* Sass Output */}
        <div style={{background:'var(--bg)',borderRadius:10,padding:'10px 14px',marginBottom:16,fontFamily:'monospace',fontSize:11,color:'var(--text-muted)',wordBreak:'break-all'}}>
          <div style={{fontSize:10,fontWeight:700,marginBottom:4,color:'var(--text-muted)'}}>SASS</div>
          ${'{gradient: '+gradCSS+'}'}
        </div>

        {/* Actions */}
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:20}}>
          <button className="btn btn-primary" style={{fontSize:12}} onClick={saveCustom}>💾 Save Preset</button>
          <label className="btn btn-secondary" style={{fontSize:12,cursor:'pointer'}}>
            🖼️ Import from Image
            <input type="file" accept="image/*" style={{display:'none'}} onChange={importFromImage} />
          </label>
          <button className="btn btn-secondary" style={{fontSize:12}} onClick={()=>setShowPresets(p=>!p)}>{showPresets?'Hide':'Show'} Presets</button>
        </div>

        {/* Presets */}
        {showPresets && (
          <div>
            <div className="label" style={{marginBottom:10}}>🎨 Gradient Presets ({PRESETS.length + saved.length})</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(100px,1fr))',gap:8}}>
              {[...saved,...PRESETS].map((p,i)=>{
                const pg = p.type==='linear'?`linear-gradient(${p.deg}deg,${p.stops.map(s=>`${s.c} ${s.pos}%`).join(',')})`:p.type==='radial'?`radial-gradient(circle,${p.stops.map(s=>`${s.c} ${s.pos}%`).join(',')})`:null;
                return (
                  <div key={i} onClick={()=>applyPreset(p)} style={{cursor:'pointer',borderRadius:10,overflow:'hidden',border:'1.5px solid var(--border)',transition:'transform 0.15s,box-shadow 0.15s'}} onMouseOver={e=>{e.currentTarget.style.transform='scale(1.04)';e.currentTarget.style.boxShadow='var(--shadow-md)';}} onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='';}}>
                    <div style={{height:44,background:pg}} />
                    <div style={{padding:'5px 7px',fontSize:10,fontWeight:700,color:'var(--text)',background:'white',textAlign:'center',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{p.name}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- REGEX TESTER ---
function RegexTester() {
  const [pattern, setPattern] = useState(''); const [flags, setFlags] = useState('g'); const [text, setText] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const result = useMemo(() => {
    if (!pattern || !text) return null;
    try {
      const re = new RegExp(pattern, flags);
      const matches = [...text.matchAll(re)];
      return { matches: matches.map(m => m[0]), count: matches.length, valid: true };
    } catch(e) { return { valid: false, error: e.message }; }
  }, [pattern, flags, text]);
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="row">
        <div className="form-group" style={{flex:3}}><label className="label">Regular Expression</label><input type="text" value={pattern} onChange={e=>setPattern(e.target.value)} placeholder="e.g. \b\w+@\w+\.\w+\b" style={{fontFamily:'monospace'}} /></div>
        <div className="form-group" style={{flex:1}}><label className="label">Flags</label><input type="text" value={flags} onChange={e=>setFlags(e.target.value)} placeholder="gi" /></div>
      </div>
      <div className="form-group"><label className="label">Test String</label><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Enter text to test against the regex…" /></div>
      <div className="flex gap-8 mt-12">
        <button className="btn btn-secondary" onClick={()=>{setPattern('');setText('');setFlags('g');}}>Clear</button>
        {result && result.valid && result.matches.length > 0 && <button className="copy-btn" onClick={()=>copy(result.matches.join('\n'),'Matches copied!')}>📋 Copy Matches</button>}
      </div>
      {result && (
        result.valid ? (
          <div>
            <div style={{display:'flex',gap:10,marginBottom:10,flexWrap:'wrap'}}>
              <span style={{background:'#eef0ff',color:'#6366f1',padding:'4px 12px',borderRadius:999,fontSize:12,fontWeight:600}}>{result.count} match{result.count!==1?'es':''}</span>
            </div>
            {result.matches.length > 0 && (
              <div className="result-box">
                {result.matches.map((m,i) => <span key={i} style={{display:'inline-block',background:'#eef0ff',color:'#6366f1',borderRadius:4,padding:'2px 8px',margin:'2px',fontFamily:'monospace',fontSize:13}}>{m}</span>)}
              </div>
            )}
          </div>
        ) : <div style={{color:'#ef4444',background:'#fff1f2',padding:'10px 14px',borderRadius:8,fontSize:13}}>⚠️ {result.error}</div>
      )}
    </div>
  );
}

// --- MARKDOWN EDITOR (live preview) ---
function MarkdownPreview() {
  const [md, setMd] = useState('# Hello World\n\nThis is **bold** and *italic* text.\n\n- Item 1\n- Item 2\n- Item 3\n\n> A blockquote example\n\n`inline code` and:\n\n```\ncode block\n```');
  const { copy, toast, clearToast } = useCopy();
  const toHTML = (text) => text
    .replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/`{3}([\s\S]+?)`{3}/g,'<pre style="background:#f3f4f6;padding:12px;border-radius:8px;overflow-x:auto;font-size:13px">$1</pre>')
    .replace(/`(.+?)`/g,'<code style="background:#f3f4f6;padding:2px 6px;border-radius:4px;font-size:13px">$1</code>')
    .replace(/^> (.+)$/gm,'<blockquote style="border-left:3px solid #6366f1;padding-left:12px;color:#6b7280;margin:8px 0">$1</blockquote>')
    .replace(/^- (.+)$/gm,'<li>$1</li>').replace(/(<li>.*<\/li>)/gs,'<ul style="padding-left:20px">$1</ul>')
    .replace(/\n\n/g,'</p><p>').replace(/^(?!<[hpublockquote])/gm,'<p>');
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="row" style={{alignItems:'flex-start'}}>
        <div className="form-group"><label className="label">Markdown Input</label><textarea value={md} onChange={e=>setMd(e.target.value)} style={{minHeight:320,fontFamily:'monospace',fontSize:13}} /></div>
        <div className="form-group"><label className="label">Live Preview</label><div style={{minHeight:320,padding:'12px 16px',background:'var(--bg)',borderRadius:10,border:'1.5px solid var(--border)',fontSize:14,lineHeight:1.7,overflow:'auto'}} dangerouslySetInnerHTML={{__html:toHTML(md)}} /></div>
      </div>
      <div className="flex gap-8 mt-12">
        <button className="copy-btn" onClick={()=>copy(md,'Markdown copied!')}>📋 Copy Markdown</button>
        <button className="btn btn-secondary" onClick={()=>setMd('')}>Clear</button>
      </div>
    </div>
  );
}

