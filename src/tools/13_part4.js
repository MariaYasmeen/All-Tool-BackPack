// --- PASSWORD GENERATOR ---
function PasswordGen() {
  const [len, setLen] = useState(16); const [upper, setUpper] = useState(true); const [lower, setLower] = useState(true); const [nums, setNums] = useState(true); const [syms, setSyms] = useState(true);
  const [pwd, setPwd] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const gen = () => {
    let chars = '';
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (nums)  chars += '0123456789';
    if (syms)  chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) return;
    setPwd(Array.from({length:len},()=>chars[Math.floor(Math.random()*chars.length)]).join(''));
  };
  const strength = pwd.length >= 16 && upper && lower && nums && syms ? 'Strong' : pwd.length >= 12 ? 'Medium' : 'Weak';
  const sColor = strength === 'Strong' ? '#10b981' : strength === 'Medium' ? '#f59e0b' : '#ef4444';
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">Length: {len}</label><input type="range" min={8} max={64} value={len} onChange={e=>setLen(+e.target.value)} /></div>
      <div style={{display:'flex',gap:16,flexWrap:'wrap',marginBottom:20}}>
        {[['Uppercase A-Z',upper,setUpper],['Lowercase a-z',lower,setLower],['Numbers 0-9',nums,setNums],['Symbols !@#',syms,setSyms]].map(([l,v,s]) => (
          <label key={l} style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer',fontSize:13,fontWeight:500}}>
            <input type="checkbox" checked={v} onChange={e=>s(e.target.checked)} /> {l}
          </label>
        ))}
      </div>
      <button className="btn btn-primary" onClick={gen}>🔒 Generate Password</button>
      {pwd && (
        <div style={{marginTop:16}}>
          <div style={{background:'var(--bg)',border:'1.5px solid var(--border)',borderRadius:12,padding:'14px 18px',fontFamily:'monospace',fontSize:16,fontWeight:700,display:'flex',justifyContent:'space-between',alignItems:'center',wordBreak:'break-all'}}>
            {pwd}
            <button className="copy-btn" style={{flexShrink:0,marginLeft:12}} onClick={()=>copy(pwd,'Password copied!')}>📋</button>
          </div>
          <div style={{marginTop:8,display:'flex',alignItems:'center',gap:8}}>
            <div style={{flex:1,height:6,background:'var(--bg)',borderRadius:999}}><div style={{width:strength==='Strong'?'100%':strength==='Medium'?'60%':'30%',height:'100%',background:sColor,borderRadius:999,transition:'width 0.3s ease'}} /></div>
            <span style={{fontSize:12,fontWeight:700,color:sColor}}>{strength}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// --- PASSWORD STRENGTH ---
function PasswordStrength() {
  const [pwd, setPwd] = useState('');
  const checks = [
    ['At least 8 characters', pwd.length >= 8],
    ['At least 12 characters', pwd.length >= 12],
    ['Uppercase letters (A-Z)', /[A-Z]/.test(pwd)],
    ['Lowercase letters (a-z)', /[a-z]/.test(pwd)],
    ['Numbers (0-9)', /\d/.test(pwd)],
    ['Special characters (!@#…)', /[^a-zA-Z0-9]/.test(pwd)],
  ];
  const score = checks.filter(([,v])=>v).length;
  const label = score <= 2 ? 'Weak' : score <= 4 ? 'Fair' : score <= 5 ? 'Good' : 'Strong';
  const color = score <= 2 ? '#ef4444' : score <= 4 ? '#f59e0b' : score <= 5 ? '#3b82f6' : '#10b981';
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Your Password</label>
        <input type="text" value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="Enter password to check strength…" />
      </div>
      {pwd && (
        <>
          <div style={{marginBottom:12}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <span style={{fontSize:13,fontWeight:600}}>Strength</span>
              <span style={{fontSize:13,fontWeight:700,color}}>{label}</span>
            </div>
            <div style={{height:8,background:'var(--bg)',borderRadius:999}}>
              <div style={{width:`${(score/6)*100}%`,height:'100%',background:color,borderRadius:999,transition:'width 0.3s ease'}} />
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:6}}>
            {checks.map(([l,v]) => (
              <div key={l} style={{display:'flex',alignItems:'center',gap:8,fontSize:13}}>
                <span style={{color:v?'#10b981':'#d1d5db',fontSize:16}}>{v?'✓':'○'}</span>
                <span style={{color:v?'var(--text)':'var(--text-muted)'}}>{l}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// --- QR CODE GENERATOR ---
function QRGenerator() {
  const [text, setText] = useState(''); const [size, setSize] = useState(200);
  const qrUrl = text ? `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}` : null;
  return (
    <div className="tool-panel">
      <div className="form-group"><label className="label">Text or URL</label><input type="text" value={text} onChange={e=>setText(e.target.value)} placeholder="https://FreeToolKit.app or any text…" /></div>
      <div className="form-group"><label className="label">Size: {size}×{size}px</label><input type="range" min={100} max={400} step={50} value={size} onChange={e=>setSize(+e.target.value)} /></div>
      {qrUrl && (
        <div className="qr-output">
          <img src={qrUrl} alt="QR Code" width={size} height={size} style={{borderRadius:8}} />
        </div>
      )}
      {qrUrl && (
        <div style={{textAlign:'center',marginTop:12}}>
          <a href={qrUrl} download="qrcode.png" className="btn btn-secondary" style={{textDecoration:'none'}}>⬇ Download QR</a>
        </div>
      )}
    </div>
  );
}

// --- RANDOM NUMBER ---
function RandomNumber() {
  const [min, setMin] = useState(1); const [max, setMax] = useState(100); const [count, setCount] = useState(1);
  const [nums, setNums] = useState([]);
  const gen = () => setNums(Array.from({length:count},()=>Math.floor(Math.random()*(+max-+min+1))+Number(min)));
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group"><label className="label">Min</label><input type="number" value={min} onChange={e=>setMin(e.target.value)} /></div>
        <div className="form-group"><label className="label">Max</label><input type="number" value={max} onChange={e=>setMax(e.target.value)} /></div>
        <div className="form-group"><label className="label">Count</label><input type="number" value={count} min={1} max={20} onChange={e=>setCount(+e.target.value)} /></div>
      </div>
      <button className="btn btn-primary" onClick={gen}>🎲 Generate</button>
      {nums.length > 0 && (
        <div className="result-box" style={{display:'flex',flexWrap:'wrap',gap:10,marginTop:16}}>
          {nums.map((n,i) => <span key={i} style={{background:'#eef0ff',color:'#6366f1',padding:'8px 18px',borderRadius:10,fontWeight:800,fontSize:20}}>{n}</span>)}
        </div>
      )}
    </div>
  );
}

// --- RANDOM NAME GENERATOR ---
function RandomName() {
  const FIRST = ['Alpha','Beta','Cyan','Delta','Echo','Flux','Gamma','Helix','Indigo','Juno','Kappa','Luna','Mira','Nova','Orion','Pixel','Quasar','Raven','Sirius','Terra','Vega','Wave','Xenon','Zara'];
  const LAST = ['Forge','Stream','Peak','Bloom','Craft','Drift','Edge','Flow','Grove','Haven','Isle','Jade','Knot','Leaf','Mist','Nest','Oak','Pine','Quest','Ridge','Sage','Tide','Vale','Wren'];
  const [names, setNames] = useState([]);
  const gen = () => setNames(Array.from({length:6},()=>`${FIRST[Math.floor(Math.random()*FIRST.length)]} ${LAST[Math.floor(Math.random()*LAST.length)]}`));
  return (
    <div className="tool-panel">
      <button className="btn btn-primary" onClick={gen}>👤 Generate Names</button>
      {names.length > 0 && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginTop:16}}>
          {names.map((n,i) => <div key={i} style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:10,padding:'12px 16px',fontWeight:600,fontSize:14}}>{n}</div>)}
        </div>
      )}
    </div>
  );
}

// --- DECISION WHEEL ---
function DecisionWheel() {
  const [options, setOptions] = useState(['Option 1','Option 2','Option 3']);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState('');
  const [rotation, setRotation] = useState(0);
  const [newOpt, setNewOpt] = useState('');
  const COLORS = ['#6366f1','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ef4444','#06b6d4','#ec4899'];

  const spin = () => {
    if (spinning || options.length < 2) return;
    setSpinning(true); setResult('');
    const extra = 1440 + Math.random() * 720;
    const newRot = rotation + extra;
    setRotation(newRot);
    setTimeout(() => {
      const idx = Math.floor(options.length - ((newRot % 360) / 360) * options.length) % options.length;
      setResult(options[Math.abs(idx)]);
      setSpinning(false);
    }, 3000);
  };

  const size = 240; const cx = size/2; const cy = size/2; const r = 110;
  const sliceAngle = (2 * Math.PI) / options.length;

  return (
    <div className="tool-panel" style={{textAlign:'center'}}>
      <div style={{display:'flex',gap:8,marginBottom:20,justifyContent:'center',flexWrap:'wrap'}}>
        {options.map((o,i) => (
          <div key={i} style={{display:'flex',alignItems:'center',gap:4,background:COLORS[i%COLORS.length]+'22',border:`1px solid ${COLORS[i%COLORS.length]}44`,borderRadius:999,padding:'4px 12px',fontSize:13}}>
            <span style={{color:COLORS[i%COLORS.length],fontWeight:600}}>{o}</span>
            <button onClick={()=>setOptions(op=>op.filter((_,j)=>j!==i))} style={{background:'none',border:'none',cursor:'pointer',color:'#999',fontSize:14,padding:0}}>✕</button>
          </div>
        ))}
      </div>
      <div style={{display:'flex',gap:8,justifyContent:'center',marginBottom:24}}>
        <input type="text" value={newOpt} onChange={e=>setNewOpt(e.target.value)} placeholder="Add option…" style={{maxWidth:200}} onKeyDown={e=>{if(e.key==='Enter'&&newOpt.trim()){setOptions(o=>[...o,newOpt.trim()]);setNewOpt('');}}} />
        <button className="btn btn-secondary" onClick={()=>{if(newOpt.trim()){setOptions(o=>[...o,newOpt.trim()]);setNewOpt('');}}}>Add</button>
      </div>
      <div style={{position:'relative',display:'inline-block',marginBottom:20}}>
        <div style={{position:'absolute',top:-12,left:'50%',transform:'translateX(-50%)',fontSize:24,zIndex:2}}>▼</div>
        <svg width={size} height={size} style={{transform:`rotate(${rotation}deg)`,transition:spinning?'transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)':'none',borderRadius:'50%',boxShadow:'0 8px 32px rgba(0,0,0,0.15)'}}>
          {options.map((opt,i) => {
            const startAngle = i * sliceAngle - Math.PI/2;
            const endAngle = (i+1) * sliceAngle - Math.PI/2;
            const x1=cx+r*Math.cos(startAngle); const y1=cy+r*Math.sin(startAngle);
            const x2=cx+r*Math.cos(endAngle); const y2=cy+r*Math.sin(endAngle);
            const midA = startAngle + sliceAngle/2;
            const tx=cx+(r*0.65)*Math.cos(midA); const ty=cy+(r*0.65)*Math.sin(midA);
            return (
              <g key={i}>
                <path d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={COLORS[i%COLORS.length]} stroke="white" strokeWidth={2} />
                <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={10} fontWeight="700" fontFamily="Poppins" style={{pointerEvents:'none'}}>{opt.length > 8 ? opt.slice(0,8)+'…' : opt}</text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={16} fill="white" stroke="#eee" strokeWidth={2} />
        </svg>
      </div>
      <div style={{marginBottom:16}}>
        <button className="btn btn-primary" onClick={spin} disabled={spinning || options.length < 2} style={{fontSize:16,padding:'12px 32px'}}>
          {spinning ? '🌀 Spinning…' : '🎡 Spin!'}
        </button>
      </div>
      {result && <div style={{fontSize:20,fontWeight:800,color:'#6366f1',padding:'16px',background:'#eef0ff',borderRadius:12,display:'inline-block'}}>🎉 {result}</div>}
    </div>
  );
}

// --- CSV VIEWER ---
function CSVViewer() {
  const [csv, setCsv] = useState('');
  const [file, setFile] = useState(null);
  const data = useMemo(() => {
    const text = csv;
    if (!text.trim()) return null;
    const rows = text.trim().split('\n').map(r => r.split(',').map(c => c.trim().replace(/^"|"$/g,'')));
    return rows;
  }, [csv]);
  const handleFile = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCsv(ev.target.result);
    reader.readAsText(f);
  };
  return (
    <div className="tool-panel">
      <div className="form-group"><label className="label">Upload CSV or Paste Below</label><input type="file" accept=".csv" onChange={handleFile} style={{marginBottom:10,width:'100%'}} /></div>
      <div className="form-group"><textarea value={csv} onChange={e=>setCsv(e.target.value)} placeholder="name,age,city&#10;Alice,25,NYC&#10;Bob,30,LA" style={{fontFamily:'monospace',fontSize:12}} /></div>
      {data && (
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:13}}>
            <thead>
              <tr style={{background:'var(--bg)'}}>
                {data[0].map((h,i) => <th key={i} style={{padding:'8px 12px',textAlign:'left',fontWeight:700,borderBottom:'2px solid var(--border)'}}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.slice(1).map((row,i) => (
                <tr key={i} style={{borderBottom:'1px solid var(--border)',background:i%2?'var(--bg)':'white'}}>
                  {row.map((c,j) => <td key={j} style={{padding:'8px 12px'}}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{marginTop:10,fontSize:12,color:'var(--text-muted)'}}>{data.length-1} rows × {data[0].length} columns</div>
        </div>
      )}
    </div>
  );
}

// --- JSON TO CSV ---
function JSONToCSV() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState(''); const [err, setErr] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const convert = () => {
    try {
      const data = JSON.parse(input);
      if (!Array.isArray(data) || !data.length) { setErr('Input must be a JSON array of objects'); return; }
      const keys = Object.keys(data[0]);
      const csv = [keys.join(','), ...data.map(r => keys.map(k => `"${String(r[k]||'').replace(/"/g,'""')}"`).join(','))].join('\n');
      setOutput(csv); setErr('');
    } catch(e) { setErr(e.message); }
  };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">JSON Array Input</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder='[{"name":"Alice","age":25},{"name":"Bob","age":30}]' style={{fontFamily:'monospace',fontSize:12}} /></div>
      <button className="btn btn-primary" onClick={convert}>Convert to CSV →</button>
      {err && <div style={{color:'#ef4444',marginTop:12,fontSize:13}}>⚠️ {err}</div>}
      {output && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:16,marginBottom:8}}>
            <span className="label" style={{margin:0}}>CSV Output</span>
            <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>
          </div>
          <div className="result-box" style={{fontFamily:'monospace',fontSize:12,whiteSpace:'pre'}}>{output}</div>
        </div>
      )}
    </div>
  );
}

// --- DUPLICATE REMOVER ---
function DuplicateRemover() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const remove = () => {
    const lines = input.split('\n');
    const unique = [...new Set(lines.map(l=>l.trim()))].filter(Boolean);
    setOutput(unique.join('\n'));
  };
  const removed = input ? input.split('\n').filter(Boolean).length - (output ? output.split('\n').filter(Boolean).length : 0) : 0;
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">Input (one item per line)</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="apple&#10;banana&#10;apple&#10;cherry&#10;banana" /></div>
      <div className="flex gap-8">
        <button className="btn btn-primary" onClick={remove}>🧹 Remove Duplicates</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {output && (
        <>
          <div className="stat-grid" style={{marginTop:12,marginBottom:12}}>
            <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>{output.split('\n').filter(Boolean).length}</div><div className="stat-card-label">Unique</div></div>
            <div className="stat-card"><div className="stat-card-num" style={{color:'#ef4444'}}>{removed}</div><div className="stat-card-label">Removed</div></div>
          </div>
          <div className="result-box" style={{whiteSpace:'pre-wrap'}}>{output}</div>
        </>
      )}
    </div>
  );
}

// --- WORD FREQUENCY ---
function WordFrequency() { return <KeywordDensity />; }

// --- EXAM COUNTDOWN ---
function ExamCountdown() {
  const [name, setName] = useState(''); const [date, setDate] = useState('');
  const [exams, setExams] = useState([]);
  const add = () => { if (!name || !date) return; setExams(e=>[...e,{name,date}]); setName(''); setDate(''); };
  const remove = (i) => setExams(e=>e.filter((_,j)=>j!==i));
  const getDays = (d) => { const diff = new Date(d)-new Date(); return Math.ceil(diff/(1000*60*60*24)); };
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group"><label className="label">Exam Name</label><input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Final Math Exam" /></div>
        <div className="form-group"><label className="label">Exam Date</label><input type="date" value={date} onChange={e=>setDate(e.target.value)} style={{width:'100%',padding:'12px 16px',border:'1.5px solid var(--border)',borderRadius:10,fontFamily:'Poppins',fontSize:14,background:'var(--bg)'}} /></div>
      </div>
      <button className="btn btn-primary" style={{marginBottom:20}} onClick={add}>+ Add Exam</button>
      {exams.map((ex,i) => {
        const d = getDays(ex.date);
        const color = d <= 3 ? '#ef4444' : d <= 7 ? '#f59e0b' : '#10b981';
        return (
          <div key={i} style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:'var(--bg)',border:'1px solid var(--border)',borderRadius:12,padding:'14px 18px',marginBottom:10}}>
            <div><div style={{fontWeight:700,fontSize:15}}>{ex.name}</div><div style={{fontSize:12,color:'var(--text-muted)',marginTop:2}}>{new Date(ex.date).toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div></div>
            <div style={{textAlign:'center',marginRight:12}}>
              <div style={{fontSize:28,fontWeight:800,color}}>{d < 0 ? '✓' : d}</div>
              <div style={{fontSize:11,color:'var(--text-muted)'}}>{d < 0 ? 'Done' : d===0?'TODAY':'days left'}</div>
            </div>
            <button onClick={()=>remove(i)} style={{background:'none',border:'none',cursor:'pointer',color:'#999',fontSize:18}}>✕</button>
          </div>
        );
      })}
      {exams.length === 0 && <div style={{textAlign:'center',color:'var(--text-muted)',padding:'24px',fontSize:14}}>No exams added yet. Add your first exam above!</div>}
    </div>
  );
}

// --- ATTENDANCE CALCULATOR ---
function AttendanceCalc() {
  const [total, setTotal] = useState(''); const [attended, setAttended] = useState(''); const [req, setReq] = useState(75);
  const pct = total && attended ? ((+attended/+total)*100).toFixed(1) : null;
  const canMiss = total && attended ? Math.floor((+attended - req/100 * +total) / (1 - req/100)) : null;
  const needToAttend = total && attended && pct < req ? Math.ceil((req/100 * +total - +attended) / (1 - req/100)) : null;
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group"><label className="label">Total Classes</label><input type="number" value={total} onChange={e=>setTotal(e.target.value)} placeholder="e.g. 60" /></div>
        <div className="form-group"><label className="label">Classes Attended</label><input type="number" value={attended} onChange={e=>setAttended(e.target.value)} placeholder="e.g. 48" /></div>
      </div>
      <div className="form-group"><label className="label">Required Attendance: {req}%</label><input type="range" min={50} max={90} value={req} onChange={e=>setReq(+e.target.value)} /></div>
      {pct && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num" style={{color:pct>=req?'#10b981':'#ef4444'}}>{pct}%</div><div className="stat-card-label">Current</div></div>
          {canMiss > 0 && <div className="stat-card"><div className="stat-card-num" style={{color:'#f59e0b'}}>{canMiss}</div><div className="stat-card-label">Can Still Miss</div></div>}
          {needToAttend > 0 && <div className="stat-card"><div className="stat-card-num" style={{color:'#ef4444'}}>{needToAttend}</div><div className="stat-card-label">Must Attend</div></div>}
        </div>
      )}
    </div>
  );
}

// --- CGPA CALCULATOR ---
function CGPACalculator() {
  const [semesters, setSemesters] = useState([{gpa:'',credits:''}]);
  const add = () => setSemesters(s=>[...s,{gpa:'',credits:''}]);
  const update = (i,k,v) => setSemesters(s=>s.map((x,j)=>j===i?{...x,[k]:v}:x));
  const cgpa = useMemo(() => {
    const valid = semesters.filter(s=>s.gpa&&s.credits);
    const total = valid.reduce((a,s)=>a+ +s.gpa * +s.credits, 0);
    const creds = valid.reduce((a,s)=>a+ +s.credits, 0);
    return creds ? (total/creds).toFixed(2) : null;
  }, [semesters]);
  return (
    <div className="tool-panel">
      {semesters.map((s,i)=>(
        <div key={i} style={{display:'flex',gap:8,marginBottom:10,alignItems:'center'}}>
          <span style={{width:90,fontSize:13,fontWeight:600,flexShrink:0}}>Semester {i+1}</span>
          <input type="number" value={s.gpa} onChange={e=>update(i,'gpa',e.target.value)} placeholder="GPA (0-4)" min={0} max={4} step={0.01} />
          <input type="number" value={s.credits} onChange={e=>update(i,'credits',e.target.value)} placeholder="Credits" min={1} />
        </div>
      ))}
      <button className="btn btn-secondary" style={{marginBottom:20}} onClick={add}>+ Add Semester</button>
      {cgpa && (
        <div style={{textAlign:'center',padding:20,background:'var(--bg)',borderRadius:12,border:'1px solid var(--border)'}}>
          <div style={{fontSize:13,color:'var(--text-muted)',marginBottom:4}}>Cumulative GPA</div>
          <div style={{fontSize:56,fontWeight:800,color:'#6366f1'}}>{cgpa}</div>
        </div>
      )}
    </div>
  );
}

// --- GRADE CALCULATOR ---
function GradeCalculator() {
  const [items, setItems] = useState([{name:'Midterm',score:'',total:'',weight:''}]);
  const add = () => setItems(i=>[...i,{name:'',score:'',total:'',weight:''}]);
  const update = (i,k,v) => setItems(it=>it.map((x,j)=>j===i?{...x,[k]:v}:x));
  const result = useMemo(()=>{
    const valid = items.filter(i=>i.score&&i.total&&i.weight);
    if (!valid.length) return null;
    const weighted = valid.reduce((a,i)=>a+((+i.score/+i.total)*100)*(+i.weight/100),0);
    const totalW = valid.reduce((a,i)=>a+ +i.weight,0);
    const final = (weighted/totalW*100).toFixed(1);
    return final;
  },[items]);
  return (
    <div className="tool-panel">
      {items.map((it,i)=>(
        <div key={i} style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:8,marginBottom:10,alignItems:'center'}}>
          <input type="text" value={it.name} onChange={e=>update(i,'name',e.target.value)} placeholder="Name" />
          <input type="number" value={it.score} onChange={e=>update(i,'score',e.target.value)} placeholder="Score" />
          <input type="number" value={it.total} onChange={e=>update(i,'total',e.target.value)} placeholder="Total" />
          <input type="number" value={it.weight} onChange={e=>update(i,'weight',e.target.value)} placeholder="Weight %" />
        </div>
      ))}
      <button className="btn btn-secondary" style={{marginBottom:20}} onClick={add}>+ Add Item</button>
      {result && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num" style={{color:'#6366f1'}}>{result}%</div><div className="stat-card-label">Weighted Grade</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>{result>=90?'A+':result>=80?'A':result>=70?'B':result>=60?'C':'F'}</div><div className="stat-card-label">Letter Grade</div></div>
        </div>
      )}
    </div>
  );
}

// --- CUSTOM TYPING TEST ---
function CustomTypingTest() {
  const [customText, setCustomText] = useState('');
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [finished, setFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const inputRef = useRef();
  const timerRef = useRef();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (started && !finished) {
      timerRef.current = setInterval(() => setElapsed(Date.now() - startTime), 500);
    }
    return () => clearInterval(timerRef.current);
  }, [started, finished, startTime]);

  const handleInput = (e) => {
    const val = e.target.value;
    if (!started) { setStarted(true); setStartTime(Date.now()); }
    setTyped(val);
    const correct = val.split('').filter((c,i)=>c===customText[i]).length;
    setAccuracy(val.length ? Math.round((correct/val.length)*100) : 100);
    if (val.length >= customText.length) {
      clearInterval(timerRef.current); setFinished(true);
      const mins = (Date.now()-startTime)/60000;
      setWpm(Math.round(customText.split(' ').length/mins));
    }
  };

  const reset = () => { setStarted(false); setFinished(false); setTyped(''); setStartTime(null); setElapsed(0); setWpm(0); setAccuracy(100); clearInterval(timerRef.current); };
  const elapsedSec = Math.floor(elapsed/1000);

  if (!customText.trim() || !started && !finished) {
    return (
      <div className="tool-panel">
        <div className="form-group"><label className="label">Enter your custom text to practice</label><textarea value={customText} onChange={e=>{setCustomText(e.target.value);reset();}} placeholder="Paste or type any text here to use as your typing practice…" style={{minHeight:120}} /></div>
        {customText.trim() && <button className="btn btn-primary" onClick={()=>{setStarted(false);setTimeout(()=>inputRef.current?.focus(),100);}}>Start Typing Practice →</button>}
      </div>
    );
  }

  return (
    <div className="tool-panel">
      <div className="stat-grid" style={{marginBottom:16}}>
        <div className="stat-card"><div className="stat-card-num" style={{color:'#6366f1'}}>{wpm||Math.round((typed.trim().split(/\s+/).filter(Boolean).length)/Math.max((Date.now()-startTime)/60000,0.01))}</div><div className="stat-card-label">WPM</div></div>
        <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>{accuracy}%</div><div className="stat-card-label">Accuracy</div></div>
        <div className="stat-card"><div className="stat-card-num" style={{color:'#f59e0b'}}>{elapsedSec}s</div><div className="stat-card-label">Time</div></div>
      </div>
      <div className="progress-wrap"><div className="progress-bar" style={{width:`${Math.min(100,(typed.length/customText.length)*100)}%`}} /></div>
      <div className="typing-area" onClick={()=>inputRef.current?.focus()}>
        {customText.split('').map((ch,i)=>{
          let cls='typing-char';
          if(i<typed.length) cls+=typed[i]===ch?' correct':' wrong';
          if(i===typed.length) cls+=' current';
          return <span key={i} className={cls}>{ch}</span>;
        })}
      </div>
      <input ref={inputRef} style={{opacity:0,height:0,padding:0,border:'none',position:'absolute'}} value={typed} onChange={handleInput} disabled={finished} autoFocus />
      {finished && <div style={{textAlign:'center',padding:16}}><div style={{fontSize:18,fontWeight:700,marginBottom:8}}>🎉 Done! {wpm} WPM at {accuracy}% accuracy</div><button className="btn btn-primary" onClick={reset}>Try Again</button></div>}
    </div>
  );
}

// --- CSV TO JSON ---
function CSVToJSON() {
  const [input, setInput] = useState(''); const [output, setOutput] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const convert = () => {
    const rows = input.trim().split('\n').map(r=>r.split(',').map(c=>c.trim().replace(/^"|"$/g,'')));
    const headers = rows[0];
    const json = rows.slice(1).map(row => Object.fromEntries(headers.map((h,i)=>[h,row[i]||''])));
    setOutput(JSON.stringify(json, null, 2));
  };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group"><label className="label">CSV Input</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="name,age,city&#10;Alice,25,NYC&#10;Bob,30,LA" style={{fontFamily:'monospace',fontSize:12}} /></div>
      <div className="flex gap-8">
        <button className="btn btn-primary" onClick={convert}>Convert to JSON →</button>
        {output && <button className="copy-btn" onClick={()=>copy(output)}>📋 Copy</button>}
      </div>
      {output && <div className="result-box" style={{fontFamily:'monospace',fontSize:12,whiteSpace:'pre-wrap',maxHeight:280,overflow:'auto'}}>{output}</div>}
    </div>
  );
}

// --- SCIENTIFIC CALCULATOR ---
function ScientificCalc() {
  const [expr, setExpr] = useState(''); const [result, setResult] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const buttons = [
    ['sin(','cos(','tan(','log(','ln('],
    ['sqrt(','pow(','abs(','PI','E'],
    ['7','8','9','÷','('],
    ['4','5','6','×',')'],
    ['1','2','3','-','%'],
    ['0','.','=','+','C'],
  ];
  const press = (b) => {
    if (b === 'C') { setExpr(''); setResult(''); return; }
    if (b === '=') {
      try {
        const safe = expr.replace(/÷/g,'/').replace(/×/g,'*').replace(/sin\(/g,'Math.sin(').replace(/cos\(/g,'Math.cos(').replace(/tan\(/g,'Math.tan(').replace(/log\(/g,'Math.log10(').replace(/ln\(/g,'Math.log(').replace(/sqrt\(/g,'Math.sqrt(').replace(/pow\(/g,'Math.pow(').replace(/abs\(/g,'Math.abs(').replace(/PI/g,'Math.PI').replace(/E/g,'Math.E');
        // eslint-disable-next-line no-new-func
        const res = Function('return '+safe)();
        setResult(String(res)); setExpr(String(res));
      } catch { setResult('Error'); }
      return;
    }
    setExpr(e => e + b);
  };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div style={{background:'var(--bg)',border:'1.5px solid var(--border)',borderRadius:12,padding:'16px',marginBottom:12,minHeight:64,fontFamily:'monospace',fontSize:20,textAlign:'right',fontWeight:700,wordBreak:'break-all'}}>
        {expr || '0'}
        {result && <div style={{fontSize:13,color:'var(--text-muted)',fontWeight:400,marginTop:4}}>= {result}</div>}
      </div>
      {buttons.map((row,ri) => (
        <div key={ri} style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:6,marginBottom:6}}>
          {row.map(b => (
            <button key={b} onClick={()=>press(b)} style={{padding:'10px 0',borderRadius:10,border:'1.5px solid var(--border)',background:b==='='?'#6366f1':b==='C'?'#fff1f2':b==='+' || b==='-' || b==='×' || b==='÷'?'#eef0ff':'white',color:b==='='?'white':b==='C'?'#ef4444':'var(--text)',fontFamily:'Poppins',fontWeight:600,fontSize:13,cursor:'pointer',transition:'all 0.15s'}}>
              {b}
            </button>
          ))}
        </div>
      ))}
      <div style={{textAlign:'center',marginTop:8}}>
        {result && <button className="copy-btn" onClick={()=>copy(result,'Result copied!')}>📋 Copy Result</button>}
      </div>
    </div>
  );
}

