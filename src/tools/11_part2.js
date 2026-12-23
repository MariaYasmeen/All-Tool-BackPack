// --- GPA CALCULATOR ---
function GPACalculator() {
  const GRADES_LETTER = [['A+',4.0],['A',4.0],['A-',3.7],['B+',3.3],['B',3.0],['B-',2.7],['C+',2.3],['C',2.0],['C-',1.7],['D+',1.3],['D',1.0],['F',0.0]];
  const [courses, setCourses] = useState([{name:'',credits:3,grade:'A',pct:'',pts:''}]);
  const [showSettings, setShowSettings] = useState(false);
  const [gradeFormat, setGradeFormat] = useState('letter');
  const [addPrior, setAddPrior] = useState(false);
  const [groupSemesters, setGroupSemesters] = useState(false);
  const [priorGpa, setPriorGpa] = useState(''); const [priorCredits, setPriorCredits] = useState('');
  const addCourse = () => setCourses(c => [...c,{name:'',credits:3,grade:'A',pct:'',pts:''}]);
  const update = (i,k,v) => setCourses(c => c.map((x,j) => j===i ? {...x,[k]:v} : x));
  const remove = (i) => setCourses(c => c.filter((_,j) => j!==i));
  const clear = () => setCourses([{name:'',credits:3,grade:'A',pct:'',pts:''}]);

  const getPoints = (c) => {
    if (gradeFormat === 'letter') return GRADES_LETTER.find(g=>g[0]===c.grade)?.[1] || 0;
    if (gradeFormat === 'percentage') { const p = +c.pct; return p>=90?4.0:p>=80?3.7:p>=70?3.0:p>=60?2.0:p>=50?1.0:0; }
    return Math.min(4.0, Math.max(0, +c.pts || 0));
  };

  const gpa = useMemo(() => {
    const total = courses.reduce((a,c) => a + getPoints(c)*+c.credits, 0);
    const creds = courses.reduce((a,c) => a + +c.credits, 0);
    let pts = creds ? total/creds : 0;
    if (addPrior && priorGpa && priorCredits) {
      const pTotal = +priorGpa * +priorCredits;
      pts = (total + pTotal) / (creds + +priorCredits);
    }
    return pts.toFixed(2);
  }, [courses, gradeFormat, addPrior, priorGpa, priorCredits]);

  const gpaColor = gpa >= 3.5 ? '#10b981' : gpa >= 2.5 ? '#f59e0b' : '#ef4444';
  const verdict = gpa >= 3.7 ? '🏆 Summa Cum Laude' : gpa >= 3.5 ? '🌟 Magna Cum Laude' : gpa >= 3.0 ? '✅ Good Standing' : gpa >= 2.0 ? '📚 Satisfactory' : '⚠️ Below Average';

  return (
    <div className="tool-panel">
      {courses.map((c,i) => (
        <div key={i} style={{display:'flex',gap:8,marginBottom:8,alignItems:'center',flexWrap:'wrap'}}>
          <input type="text" value={c.name} onChange={e=>update(i,'name',e.target.value)} placeholder={`Course ${i+1}`} style={{flex:'2 1 120px',minWidth:100}} />
          <input type="number" value={c.credits} onChange={e=>update(i,'credits',+e.target.value)} min={1} max={6} style={{width:60,flex:'none'}} title="Credits" />
          {gradeFormat==='letter' && <select value={c.grade} onChange={e=>update(i,'grade',e.target.value)} style={{width:80,flex:'none'}}>{GRADES_LETTER.map(([g])=><option key={g}>{g}</option>)}</select>}
          {gradeFormat==='percentage' && <input type="number" value={c.pct} onChange={e=>update(i,'pct',e.target.value)} placeholder="%" min={0} max={100} style={{width:80,flex:'none'}} />}
          {gradeFormat==='points' && <input type="number" value={c.pts} onChange={e=>update(i,'pts',e.target.value)} placeholder="0-4" min={0} max={4} step={0.1} style={{width:80,flex:'none'}} />}
          <button onClick={()=>remove(i)} style={{background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#ef4444',padding:'0 4px',flexShrink:0}}>✕</button>
        </div>
      ))}

      <div style={{display:'flex',gap:8,marginBottom:20,flexWrap:'wrap'}}>
        <button className="btn btn-secondary" onClick={addCourse} style={{fontSize:13}}>+ Add Course</button>
        <button style={{background:'#10b981',color:'white',border:'none',borderRadius:999,padding:'8px 18px',fontFamily:'Poppins',fontWeight:600,fontSize:13,cursor:'pointer',display:'flex',alignItems:'center',gap:6}} onClick={()=>{}}>▶ Calculate</button>
        <button className="btn btn-secondary" onClick={clear} style={{fontSize:13}}>Clear</button>
        <button onClick={()=>setShowSettings(s=>!s)} style={{background:'none',border:'none',color:'#6366f1',fontWeight:600,fontSize:13,cursor:'pointer',textDecoration:'underline',fontFamily:'Poppins'}}>⚙️ Settings</button>
      </div>

      {showSettings && (
        <div style={{background:'var(--bg)',border:'1.5px solid var(--border)',borderRadius:14,padding:'20px',marginBottom:20,animation:'fadeUp 0.2s ease'}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:14}}>⚙️ Calculator Settings</div>
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:8,textTransform:'uppercase',letterSpacing:'0.06em'}}>Grade Format:</div>
            <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
              {[['letter','Letter (A, B+, C-)'],['percentage','Percentage (%)'],['points','Point Value (0–4.0)']].map(([v,l])=>(
                <label key={v} style={{display:'flex',alignItems:'center',gap:6,fontSize:13,cursor:'pointer',fontWeight:gradeFormat===v?700:400}}>
                  <input type="radio" name="gf" value={v} checked={gradeFormat===v} onChange={()=>setGradeFormat(v)} />
                  {l}
                </label>
              ))}
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            <label style={{display:'flex',alignItems:'center',gap:8,fontSize:13,cursor:'pointer'}}>
              <input type="checkbox" checked={addPrior} onChange={e=>setAddPrior(e.target.checked)} />
              Add GPA of prior semesters (cumulative)
            </label>
            {addPrior && (
              <div style={{display:'flex',gap:10,marginLeft:22,flexWrap:'wrap'}}>
                <div style={{flex:1,minWidth:120}}><label className="label" style={{fontSize:11}}>Prior GPA</label><input type="number" value={priorGpa} onChange={e=>setPriorGpa(e.target.value)} placeholder="e.g. 3.5" min={0} max={4} step={0.01} /></div>
                <div style={{flex:1,minWidth:120}}><label className="label" style={{fontSize:11}}>Total Prior Credits</label><input type="number" value={priorCredits} onChange={e=>setPriorCredits(e.target.value)} placeholder="e.g. 60" min={0} /></div>
              </div>
            )}
            <label style={{display:'flex',alignItems:'center',gap:8,fontSize:13,cursor:'pointer'}}>
              <input type="checkbox" checked={groupSemesters} onChange={e=>setGroupSemesters(e.target.checked)} />
              Group courses into semesters
            </label>
          </div>
        </div>
      )}

      <div style={{textAlign:'center',padding:'20px',background:'var(--bg)',borderRadius:12,border:'1px solid var(--border)'}}>
        <div style={{fontSize:13,color:'var(--text-muted)',marginBottom:4}}>Your GPA</div>
        <div style={{fontSize:56,fontWeight:800,color:gpaColor,lineHeight:1}}>{gpa}</div>
        <div style={{fontSize:13,color:gpaColor,marginTop:6,fontWeight:600}}>{verdict}</div>
        <div style={{display:'flex',justifyContent:'center',gap:8,marginTop:12,flexWrap:'wrap'}}>
          {[['< 2.0','Below Avg','#ef4444'],['2.0–2.9','Satisfactory','#f59e0b'],['3.0–3.4','Good','#3b82f6'],['3.5+','Excellent','#10b981']].map(([r,l,c])=>(
            <div key={l} style={{background:`${c}18`,color:c,padding:'3px 10px',borderRadius:999,fontSize:11,fontWeight:600}}>{l} ({r})</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- PERCENTAGE CALCULATOR ---
function PercentageCalc() {
  const [tab, setTab] = useState(0);
  // Section 1: Common phrase
  const [pct1, setPct1] = useState(''); const [val1, setVal1] = useState('');
  const [val2a, setVal2a] = useState(''); const [val2b, setVal2b] = useState('');
  const [val3a, setVal3a] = useState(''); const [pct3, setPct3] = useState('');
  // Section 2: Percentage difference
  const [diff1, setDiff1] = useState(''); const [diff2, setDiff2] = useState('');
  // Section 3: Percentage change
  const [chgInit, setChgInit] = useState(''); const [chgPct, setChgPct] = useState(''); const [chgDir, setChgDir] = useState('increase'); const [chgResult, setChgResult] = useState('');

  const r1 = pct1 && val1 ? ((+pct1/100)*+val1).toFixed(4) : null;
  const r2 = val2a && val2b ? ((+val2a/+val2b)*100).toFixed(4) : null;
  const r3 = val3a && pct3 ? ((+val3a/(+pct3/100)).toFixed(4)) : null;
  const diffResult = diff1 && diff2 ? (Math.abs(+diff1 - +diff2) / ((+diff1 + +diff2) / 2) * 100).toFixed(4) : null;
  const chgCalc = () => {
    if (chgInit && chgPct) { const r = chgDir==='increase' ? +chgInit * (1 + +chgPct / 100) : +chgInit * (1 - +chgPct / 100); setChgResult(r.toFixed(4)); }
    else if (chgInit && chgResult) { const p = ((+chgResult-+chgInit)/+chgInit*100); setChgPct(Math.abs(p).toFixed(2)); setChgDir(p>=0?'increase':'decrease'); }
    else if (chgPct && chgResult) { const i = chgDir==='increase' ? +chgResult / (1 + +chgPct / 100) : +chgResult / (1 - +chgPct / 100); setChgInit(i.toFixed(4)); }
  };

  const bx = {background:'var(--bg)',border:'1.5px solid var(--border)',borderRadius:12,padding:16,marginBottom:16};
  const Res = ({val,label}) => val ? <div style={{background:'#eef0ff',borderRadius:10,padding:'12px 16px',marginTop:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
    <span style={{color:'var(--text-muted)',fontSize:13}}>{label}</span>
    <span style={{fontSize:22,fontWeight:800,color:'#6366f1'}}>{val}</span>
  </div> : null;

  return (
    <div className="tool-panel">
      {/* Section 1 */}
      <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:'var(--text)'}}>📐 Common Percentage Calculations</div>
      <div style={bx}>
        <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10}}>What is X% of Y?</div>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <input type="number" value={pct1} onChange={e=>setPct1(e.target.value)} placeholder="X%" style={{flex:1,minWidth:80}} />
          <span style={{color:'var(--text-muted)',fontWeight:600}}>% of</span>
          <input type="number" value={val1} onChange={e=>setVal1(e.target.value)} placeholder="Y" style={{flex:1,minWidth:80}} />
        </div>
        <Res val={r1} label="Result:" />
      </div>
      <div style={bx}>
        <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10}}>X is what % of Y?</div>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <input type="number" value={val2a} onChange={e=>setVal2a(e.target.value)} placeholder="X" style={{flex:1,minWidth:80}} />
          <span style={{color:'var(--text-muted)',fontWeight:600}}>is what % of</span>
          <input type="number" value={val2b} onChange={e=>setVal2b(e.target.value)} placeholder="Y" style={{flex:1,minWidth:80}} />
        </div>
        <Res val={r2 ? r2+'%' : null} label="Percentage:" />
      </div>
      <div style={bx}>
        <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10}}>X is Y% of what?</div>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <input type="number" value={val3a} onChange={e=>setVal3a(e.target.value)} placeholder="X" style={{flex:1,minWidth:80}} />
          <span style={{color:'var(--text-muted)',fontWeight:600}}>is</span>
          <input type="number" value={pct3} onChange={e=>setPct3(e.target.value)} placeholder="Y%" style={{flex:1,minWidth:80}} />
          <span style={{color:'var(--text-muted)',fontWeight:600}}>% of</span>
        </div>
        <Res val={r3} label="Total:" />
      </div>

      {/* Section 2: Difference */}
      <div style={{fontWeight:700,fontSize:14,margin:'8px 0 14px',color:'var(--text)'}}>📊 Percentage Difference</div>
      <div style={bx}>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',marginBottom:8}}>
          <div style={{flex:1}}><label className="label" style={{fontSize:11}}>Value 1</label><input type="number" value={diff1} onChange={e=>setDiff1(e.target.value)} placeholder="e.g. 50" /></div>
          <div style={{flex:1}}><label className="label" style={{fontSize:11}}>Value 2</label><input type="number" value={diff2} onChange={e=>setDiff2(e.target.value)} placeholder="e.g. 75" /></div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <Res val={diffResult ? diffResult+'%' : null} label="% Difference:" />
          <button className="btn btn-secondary" style={{marginTop:12,padding:'8px 14px',fontSize:12}} onClick={()=>{setDiff1('');setDiff2('');}}>Clear</button>
        </div>
      </div>

      {/* Section 3: Change */}
      <div style={{fontWeight:700,fontSize:14,margin:'8px 0 14px',color:'var(--text)'}}>📈 Percentage Increase / Decrease</div>
      <div style={bx}>
        <div style={{display:'flex',gap:8,marginBottom:10,flexWrap:'wrap'}}>
          <div style={{flex:1,minWidth:100}}><label className="label" style={{fontSize:11}}>Initial Value</label><input type="number" value={chgInit} onChange={e=>setChgInit(e.target.value)} placeholder="e.g. 200" /></div>
          <div style={{flex:1,minWidth:80}}><label className="label" style={{fontSize:11}}>Percentage (%)</label><input type="number" value={chgPct} onChange={e=>setChgPct(e.target.value)} placeholder="e.g. 25" /></div>
          <div style={{flex:1,minWidth:100}}><label className="label" style={{fontSize:11}}>Result</label><input type="number" value={chgResult} onChange={e=>setChgResult(e.target.value)} placeholder="auto" /></div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{display:'flex',gap:6}}>
            {['increase','decrease'].map(d=>(
              <label key={d} style={{display:'flex',alignItems:'center',gap:5,fontSize:13,cursor:'pointer',fontWeight:chgDir===d?700:400}}>
                <input type="radio" name="chgdir" value={d} checked={chgDir===d} onChange={()=>setChgDir(d)} />
                {d.charAt(0).toUpperCase()+d.slice(1)}
              </label>
            ))}
          </div>
          <button className="btn btn-primary" style={{fontSize:12,padding:'8px 16px'}} onClick={chgCalc}>Calculate</button>
          <button className="btn btn-secondary" style={{fontSize:12,padding:'8px 12px'}} onClick={()=>{setChgInit('');setChgPct('');setChgResult('');}}>Clear</button>
        </div>
        {chgResult && chgInit && chgPct && <Res val={chgResult} label={`After ${chgPct}% ${chgDir}:`} />}
      </div>
    </div>
  );
}

// --- AGE CALCULATOR ---
function AgeCalculator() {
  const [dob, setDob] = useState('');
  const age = useMemo(() => {
    if (!dob) return null;
    const d = new Date(dob); const now = new Date();
    let y = now.getFullYear()-d.getFullYear(); let m = now.getMonth()-d.getMonth(); let dd = now.getDate()-d.getDate();
    if (dd < 0) { m--; dd += new Date(now.getFullYear(),now.getMonth(),0).getDate(); }
    if (m < 0) { y--; m += 12; }
    const nextBd = new Date(now.getFullYear(), d.getMonth(), d.getDate());
    if (nextBd < now) nextBd.setFullYear(now.getFullYear()+1);
    const daysToNext = Math.ceil((nextBd-now)/(1000*60*60*24));
    return { y, m, dd, daysToNext, totalDays: Math.floor((now-d)/(1000*60*60*24)) };
  }, [dob]);
  return (
    <div className="tool-panel">
      <div className="form-group"><label className="label">Date of Birth</label><input type="date" value={dob} onChange={e=>setDob(e.target.value)} style={{width:'100%',padding:'12px 16px',border:'1.5px solid var(--border)',borderRadius:10,fontFamily:'Poppins',fontSize:14,background:'var(--bg)'}} /></div>
      {age && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num" style={{color:'#6366f1'}}>{age.y}</div><div className="stat-card-label">Years</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#f59e0b'}}>{age.m}</div><div className="stat-card-label">Months</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>{age.dd}</div><div className="stat-card-label">Days</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#3b82f6'}}>{age.totalDays.toLocaleString()}</div><div className="stat-card-label">Total Days Lived</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#ef4444'}}>🎂 {age.daysToNext}</div><div className="stat-card-label">Days to Birthday</div></div>
        </div>
      )}
    </div>
  );
}

// --- BMI CALCULATOR ---
function BMICalculator() {
  const [unit, setUnit] = useState('metric');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const bmi = useMemo(() => {
    if (!height || !weight) return null;
    let h = +height, w = +weight;
    if (unit === 'imperial') { h *= 0.0254; w *= 0.453592; } else h /= 100;
    const val = (w/(h*h)).toFixed(1);
    const cat = val < 18.5 ? ['Underweight','#3b82f6'] : val < 25 ? ['Normal','#10b981'] : val < 30 ? ['Overweight','#f59e0b'] : ['Obese','#ef4444'];
    return { val, cat: cat[0], color: cat[1] };
  }, [height, weight, unit]);
  return (
    <div className="tool-panel">
      <div className="tabs" style={{marginBottom:20}}>
        <button className={`tab ${unit==='metric'?'active':''}`} onClick={() => setUnit('metric')}>Metric (cm/kg)</button>
        <button className={`tab ${unit==='imperial'?'active':''}`} onClick={() => setUnit('imperial')}>Imperial (in/lb)</button>
      </div>
      <div className="row">
        <div className="form-group"><label className="label">Height ({unit==='metric'?'cm':'inches'})</label><input type="number" value={height} onChange={e=>setHeight(e.target.value)} placeholder={unit==='metric'?'170':'67'} /></div>
        <div className="form-group"><label className="label">Weight ({unit==='metric'?'kg':'lbs'})</label><input type="number" value={weight} onChange={e=>setWeight(e.target.value)} placeholder={unit==='metric'?'70':'155'} /></div>
      </div>
      {bmi && (
        <div className="bmi-gauge">
          <div className="bmi-num" style={{color:bmi.color}}>{bmi.val}</div>
          <div className="bmi-category" style={{color:bmi.color}}>{bmi.cat}</div>
          <div style={{display:'flex',gap:6,justifyContent:'center',marginTop:16,flexWrap:'wrap'}}>
            {[['< 18.5','Underweight','#3b82f6'],['18.5–24.9','Normal','#10b981'],['25–29.9','Overweight','#f59e0b'],['≥ 30','Obese','#ef4444']].map(([r,l,c]) => (
              <div key={l} style={{background:`${c}18`,color:c,padding:'4px 12px',borderRadius:999,fontSize:12,fontWeight:600}}>{l} ({r})</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// --- LOAN EMI ---
function LoanEMI() {
  const [p, setP] = useState(''); const [r, setR] = useState(''); const [n, setN] = useState('');
  const result = useMemo(() => {
    if (!p || !r || !n) return null;
    const R = (+r/12)/100; const N = +n*12;
    const emi = (+p * R * Math.pow(1+R,N)) / (Math.pow(1+R,N)-1);
    const total = emi * N; const interest = total - +p;
    return { emi: emi.toFixed(0), total: total.toFixed(0), interest: interest.toFixed(0) };
  }, [p,r,n]);
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group"><label className="label">Loan Amount</label><input type="number" value={p} onChange={e=>setP(e.target.value)} placeholder="e.g. 500000" /></div>
        <div className="form-group"><label className="label">Annual Interest Rate (%)</label><input type="number" value={r} onChange={e=>setR(e.target.value)} placeholder="e.g. 10" /></div>
        <div className="form-group"><label className="label">Loan Term (Years)</label><input type="number" value={n} onChange={e=>setN(e.target.value)} placeholder="e.g. 5" /></div>
      </div>
      {result && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num" style={{color:'#6366f1'}}>₨{Number(result.emi).toLocaleString()}</div><div className="stat-card-label">Monthly EMI</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#ef4444'}}>₨{Number(result.interest).toLocaleString()}</div><div className="stat-card-label">Total Interest</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>₨{Number(result.total).toLocaleString()}</div><div className="stat-card-label">Total Payment</div></div>
        </div>
      )}
    </div>
  );
}

// --- DISCOUNT CALCULATOR ---
// --- CURRENCY CONVERTER ---
// Uses ExchangeRate-API free tier (no key needed for basic endpoint)
// Free API: https://open.er-api.com/v6/latest/USD (1,500 req/month free)
function CurrencyConverter() {
  const CURRENCIES = ['USD','EUR','GBP','PKR','INR','AED','SAR','CAD','AUD','JPY','CNY','CHF','SGD','MYR','TRY','BDT','EGP','NGN','KES','ZAR'];
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('PKR');
  const [amount, setAmount] = useState('1');
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');

  const fetchRates = async (base) => {
    setLoading(true); setError('');
    try {
      // Using open.er-api.com — free, no key needed, updates daily
      const res = await fetch(`https://open.er-api.com/v6/latest/${base}`);
      const data = await res.json();
      if (data.result === 'success') {
        setRates({ base: data.base_code, rates: data.rates });
        const d = new Date(data.time_last_update_utc);
        setLastUpdated(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
      } else {
        setError('Could not fetch rates. Please try again.');
      }
    } catch {
      setError('Network error. Check your connection and try again.');
    }
    setLoading(false);
  };

  useEffect(() => { fetchRates(from); }, [from]);

  const result = rates && amount ? ((parseFloat(amount) || 0) * (rates.rates[to] || 0)).toFixed(4) : null;
  const rate = rates ? (rates.rates[to] || 0).toFixed(6) : null;

  const swap = () => { const tmp = from; setFrom(to); setTo(tmp); };

  return (
    <div className="tool-panel">
      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap',alignItems:'flex-end'}}>
        <div style={{flex:1,minWidth:100}}>
          <label className="label">Amount</label>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="1" min="0" />
        </div>
        <div style={{flex:1,minWidth:100}}>
          <label className="label">From</label>
          <select value={from} onChange={e=>setFrom(e.target.value)}>
            {CURRENCIES.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={swap} style={{background:'none',border:'1.5px solid var(--border)',borderRadius:10,padding:'10px 14px',cursor:'pointer',marginBottom:0,display:'flex',alignItems:'center',color:'var(--text-muted)',transition:'all 0.2s'}} title="Swap currencies">
          <Icon name="arrow-left-right" size={16} color="currentColor" />
        </button>
        <div style={{flex:1,minWidth:100}}>
          <label className="label">To</label>
          <select value={to} onChange={e=>setTo(e.target.value)}>
            {CURRENCIES.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {loading && <div style={{textAlign:'center',padding:'20px',color:'var(--text-muted)',fontSize:13}}>
        <Icon name="refresh-cw" size={16} color="var(--text-muted)" /> Fetching live rates…
      </div>}
      {error && <div style={{background:'#fff1f2',border:'1px solid #fecaca',borderRadius:10,padding:'12px 14px',color:'#ef4444',fontSize:13}}>{error}</div>}

      {result && !loading && (
        <div style={{background:'linear-gradient(135deg,#eef0ff,#e0e7ff)',borderRadius:14,padding:'20px 24px',textAlign:'center',border:'1px solid #c7d2fe',marginBottom:12}}>
          <div style={{fontSize:13,color:'#6366f1',fontWeight:600,marginBottom:4}}>
            {amount} {from} =
          </div>
          <div style={{fontSize:38,fontWeight:900,color:'#4f46e5',letterSpacing:'-0.5px',fontFamily:'Plus Jakarta Sans, Inter, sans-serif'}}>
            {parseFloat(result).toLocaleString('en', {maximumFractionDigits:4})} <span style={{fontSize:20}}>{to}</span>
          </div>
          {rate && <div style={{fontSize:12,color:'#818cf8',marginTop:8}}>1 {from} = {rate} {to}</div>}
          {lastUpdated && <div style={{fontSize:11,color:'#a5b4fc',marginTop:4}}>Rates updated: {lastUpdated}</div>}
        </div>
      )}

      {/* Quick reference grid */}
      {rates && !loading && (
        <div>
          <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10,textTransform:'uppercase',letterSpacing:'0.05em'}}>
            1 {from} in popular currencies
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))',gap:8}}>
            {['USD','EUR','GBP','PKR','INR','AED','SAR','CAD','JPY','CNY'].filter(c=>c!==from).map(c=>(
              <div key={c} style={{background:'var(--bg)',borderRadius:10,padding:'10px 12px',border:'1px solid var(--border)',textAlign:'center'}}>
                <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:2}}>{c}</div>
                <div style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>{(rates.rates[c]||0).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:12,fontSize:11,color:'var(--text-muted)',textAlign:'center'}}>
            <Icon name="globe" size={11} color="var(--text-muted)" /> Powered by open.er-api.com · Free tier · Updates daily
          </div>
        </div>
      )}
    </div>
  );
}

// --- DISCOUNT CALCULATOR ---
function DiscountCalculator() {
  const [price, setPrice] = useState(''); const [disc, setDisc] = useState('');
  const result = useMemo(() => {
    if (!price || !disc) return null;
    const saved = (+price * +disc) / 100; const final = +price - saved;
    return { saved: saved.toFixed(2), final: final.toFixed(2) };
  }, [price, disc]);
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group"><label className="label">Original Price</label><input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="e.g. 1200" /></div>
        <div className="form-group"><label className="label">Discount (%)</label><input type="number" value={disc} onChange={e=>setDisc(e.target.value)} placeholder="e.g. 20" /></div>
      </div>
      {result && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-card-num" style={{color:'#10b981'}}>{price - result.saved}</div><div className="stat-card-label">Final Price</div></div>
          <div className="stat-card"><div className="stat-card-num" style={{color:'#ef4444'}}>-{result.saved}</div><div className="stat-card-label">You Save</div></div>
        </div>
      )}
    </div>
  );
}

// --- ZAKAT CALCULATOR ---
function ZakatCalculator() {
  const [gold, setGold] = useState(''); const [silver, setSilver] = useState(''); const [cash, setCash] = useState(''); const [invest, setInvest] = useState('');
  const NISAB_SILVER_PKR = 67000; // approx
  const total = (+gold||0)*0.025 + (+silver||0)*0.025 + (+cash||0)*0.025 + (+invest||0)*0.025;
  const totalAssets = (+gold||0)+(+silver||0)+(+cash||0)+(+invest||0);
  const eligible = totalAssets >= NISAB_SILVER_PKR;
  return (
    <div className="tool-panel">
      <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:16}}>🌙 Zakat is 2.5% of wealth above Nisab held for one lunar year. Enter values in PKR.</p>
      {[['Gold Value (PKR)',gold,setGold],['Silver Value (PKR)',silver,setSilver],['Cash & Bank Balance',cash,setCash],['Investments & Stocks',invest,setInvest]].map(([l,v,s]) => (
        <div key={l} className="form-group"><label className="label">{l}</label><input type="number" value={v} onChange={e=>s(e.target.value)} placeholder="0" /></div>
      ))}
      <div style={{background:eligible?'#ecfdf5':'#fff8ed',border:`1px solid ${eligible?'#10b981':'#f59e0b'}`,borderRadius:12,padding:20,textAlign:'center',marginTop:8}}>
        <div style={{fontSize:13,marginBottom:6,color:'var(--text-muted)'}}>{eligible ? '✅ Above Nisab – Zakat is due' : '⚠️ Below Nisab threshold'}</div>
        <div style={{fontSize:42,fontWeight:800,color:eligible?'#10b981':'#f59e0b'}}>PKR {total.toLocaleString('en',{maximumFractionDigits:0})}</div>
        <div style={{fontSize:13,color:'var(--text-muted)',marginTop:4}}>Estimated Zakat Due</div>
      </div>
    </div>
  );
}

// --- UNIT CONVERTER ---
function UnitConverter() {
  const cats = {
    Length: { units: ['Meter','Kilometer','Mile','Foot','Inch','Centimeter','Yard'], toBase: [1,1000,1609.34,0.3048,0.0254,0.01,0.9144] },
    Weight: { units: ['Kilogram','Gram','Pound','Ounce','Ton'], toBase: [1,0.001,0.453592,0.0283495,1000] },
    Temperature: { special: true },
    Area: { units: ['sq meter','sq km','sq foot','sq mile','acre','hectare'], toBase: [1,1e6,0.092903,2.58999e6,4046.86,10000] },
  };
  const [cat, setCat] = useState('Length'); const [from, setFrom] = useState(0); const [to, setTo] = useState(1); const [val, setVal] = useState('');
  const c = cats[cat];
  const convert = () => {
    if (!val) return '';
    if (cat === 'Temperature') {
      const v = +val;
      if (from===0 && to===1) return ((v*9/5)+32).toFixed(4); // C->F
      if (from===1 && to===0) return ((v-32)*5/9).toFixed(4); // F->C
      if (from===0 && to===2) return (v+273.15).toFixed(4); // C->K
      if (from===2 && to===0) return (v-273.15).toFixed(4); // K->C
      if (from===1 && to===2) return ((v-32)*5/9+273.15).toFixed(4);
      if (from===2 && to===1) return (((v-273.15)*9/5)+32).toFixed(4);
      return v.toFixed(4);
    }
    return ((+val * c.toBase[from]) / c.toBase[to]).toFixed(6);
  };
  const units = cat === 'Temperature' ? ['Celsius','Fahrenheit','Kelvin'] : c.units;
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Category</label>
        <select value={cat} onChange={e=>{setCat(e.target.value);setFrom(0);setTo(1);}}>
          {Object.keys(cats).map(k => <option key={k}>{k}</option>)}
        </select>
      </div>
      <div className="row">
        <div className="form-group"><label className="label">From</label><select value={from} onChange={e=>setFrom(+e.target.value)}>{units.map((u,i)=><option key={u} value={i}>{u}</option>)}</select></div>
        <div className="form-group"><label className="label">To</label><select value={to} onChange={e=>setTo(+e.target.value)}>{units.map((u,i)=><option key={u} value={i}>{u}</option>)}</select></div>
      </div>
      <div className="form-group"><label className="label">Value</label><input type="number" value={val} onChange={e=>setVal(e.target.value)} placeholder="Enter value…" /></div>
      {val && <div className="result-box" style={{textAlign:'center',fontSize:22,fontWeight:700,color:'#6366f1'}}>{convert()} {units[to]}</div>}
    </div>
  );
}

