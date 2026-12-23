// --- WORD COUNTER ---
function WordCounter() {
  const [text, setText] = useState('');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, '').length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
  const paras = text.split(/\n\n+/).filter(p => p.trim()).length || (text.trim() ? 1 : 0);
  const readTime = Math.max(1, Math.ceil(words / 200));
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Enter or paste your text</label>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Start typing or paste your text here…" style={{ minHeight: 200 }} />
      </div>
      <div className="stat-grid">
        {[
          [words,'Words','#6366f1'],
          [chars,'Characters','#f59e0b'],
          [charsNoSpace,'Chars (no space)','#10b981'],
          [sentences,'Sentences','#3b82f6'],
          [paras,'Paragraphs','#8b5cf6'],
          [`${readTime} min`,'Read Time','#ef4444'],
        ].map(([n,l,c]) => (
          <div key={l} className="stat-card">
            <div className="stat-card-num" style={{ color: c }}>{n}</div>
            <div className="stat-card-label">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- CHARACTER COUNTER ---
function CharacterCounter() { return <WordCounter />; }

// --- READING TIME ---
function ReadingTime() {
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(200);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const mins = words / wpm;
  const readMins = Math.floor(mins); const readSecs = Math.round((mins - readMins) * 60);
  const speakMins = Math.floor(words / 130); const speakSecs = Math.round(((words/130) - speakMins) * 60);
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Your text</label>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste your article or text here…" style={{ minHeight: 180 }} />
      </div>
      <div className="form-group">
        <label className="label">Reading speed: {wpm} WPM</label>
        <input type="range" min="100" max="500" value={wpm} onChange={e => setWpm(+e.target.value)} />
      </div>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-card-num" style={{color:'#6366f1'}}>{readMins}m {readSecs}s</div>
          <div className="stat-card-label">Reading Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-num" style={{color:'#f59e0b'}}>{speakMins}m {speakSecs}s</div>
          <div className="stat-card-label">Speaking Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-num" style={{color:'#10b981'}}>{words}</div>
          <div className="stat-card-label">Words</div>
        </div>
      </div>
    </div>
  );
}

// --- CASE CONVERTER ---
function CaseConverter() {
  const { copy, toast, clearToast } = useCopy();
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const convert = (type) => {
    let out = input;
    if (type === 'upper') out = input.toUpperCase();
    else if (type === 'lower') out = input.toLowerCase();
    else if (type === 'title') out = input.replace(/\b\w/g, c => c.toUpperCase());
    else if (type === 'sentence') out = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    else if (type === 'camel') out = input.split(/[\s_-]+/).map((w,i) => i===0 ? w.toLowerCase() : w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join('');
    else if (type === 'snake') out = input.toLowerCase().replace(/\s+/g, '_');
    else if (type === 'kebab') out = input.toLowerCase().replace(/\s+/g, '-');
    else if (type === 'pascal') out = input.split(/[\s_-]+/).map(w => w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join('');
    setResult(out);
  };
  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">Input Text</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Enter text to convert…" />
      </div>
      <div className="flex gap-8" style={{flexWrap:'wrap', marginBottom: 16}}>
        {[['upper','UPPERCASE'],['lower','lowercase'],['title','Title Case'],['sentence','Sentence case'],['camel','camelCase'],['snake','snake_case'],['kebab','kebab-case'],['pascal','PascalCase']].map(([t,l]) => (
          <button key={t} className="btn btn-secondary" style={{fontSize:13,padding:'8px 14px'}} onClick={() => convert(t)}>{l}</button>
        ))}
      </div>
      {result && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <span className="label" style={{margin:0}}>Result</span>
            <button className="copy-btn" onClick={() => copy(result)}>📋 Copy</button>
          </div>
          <div className="result-box">{result}</div>
        </div>
      )}
    </div>
  );
}

// --- TEXT COMPARE ---
function TextCompare() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const diff = useMemo(() => {
    const wa = a.split(/\s+/); const wb = b.split(/\s+/);
    const added = wb.filter(w => !wa.includes(w)).length;
    const removed = wa.filter(w => !wb.includes(w)).length;
    return { added, removed, same: a.trim() === b.trim() };
  }, [a, b]);
  return (
    <div className="tool-panel">
      <div className="row">
        <div className="form-group">
          <label className="label">Text A</label>
          <textarea value={a} onChange={e => setA(e.target.value)} placeholder="Original text…" />
        </div>
        <div className="form-group">
          <label className="label">Text B</label>
          <textarea value={b} onChange={e => setB(e.target.value)} placeholder="Modified text…" />
        </div>
      </div>
      {(a || b) && (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-card-num" style={{color: diff.same ? '#10b981' : '#ef4444'}}>{diff.same ? '✓' : '✗'}</div>
            <div className="stat-card-label">{diff.same ? 'Identical' : 'Different'}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-num" style={{color:'#10b981'}}>+{diff.added}</div>
            <div className="stat-card-label">Words Added</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-num" style={{color:'#ef4444'}}>-{diff.removed}</div>
            <div className="stat-card-label">Words Removed</div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- KEYWORD DENSITY ---
function KeywordDensity() {
  const [text, setText] = useState('');
  const data = useMemo(() => {
    if (!text.trim()) return [];
    const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    const freq = {};
    words.forEach(w => { freq[w] = (freq[w]||0)+1; });
    return Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,20).map(([w,c]) => ({
      word: w, count: c, pct: ((c/words.length)*100).toFixed(1)
    }));
  }, [text]);
  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Paste your text</label>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Enter text to analyze keyword density…" />
      </div>
      {data.length > 0 && (
        <div>
          <div className="label">Top Keywords</div>
          {data.map(({ word, count, pct }) => (
            <div key={word} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
              <span style={{width:110,fontWeight:600,fontSize:13}}>{word}</span>
              <div style={{flex:1,height:8,background:'var(--bg)',borderRadius:999,overflow:'hidden'}}>
                <div style={{width:`${Math.min(100,pct*5)}%`,height:'100%',background:'#6366f1',borderRadius:999}} />
              </div>
              <span style={{fontSize:12,color:'var(--text-muted)',width:60,textAlign:'right'}}>{count}× ({pct}%)</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- AI TOOLS (using Anthropic API) ---
function AITool({ systemPrompt, placeholder, label, btnLabel = 'Generate', inputLabel = 'Your Prompt' }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const { copy, toast, clearToast } = useCopy();

  const run = async () => {
    if (!input.trim()) return;
    setLoading(true); setOutput('');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: 'user', content: input }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.map(b => b.text||'').join('') || 'Error getting response.');
    } catch {
      setOutput('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div className="form-group">
        <label className="label">{inputLabel}</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={placeholder} style={{minHeight:120}} />
      </div>
      <button className="btn btn-primary" onClick={run} disabled={loading || !input.trim()}>
        {loading ? '⏳ Generating…' : `✨ ${btnLabel}`}
      </button>
      {output && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'16px 0 8px'}}>
            <span className="label" style={{margin:0}}>{label}</span>
            <button className="copy-btn" onClick={() => copy(output)}>📋 Copy</button>
          </div>
          <div className="result-box" style={{whiteSpace:'pre-wrap'}}>{output}</div>
        </div>
      )}
    </div>
  );
}

function AIEssay() {
  return <AITool systemPrompt="You are an expert essay writer. Write well-structured, academic essays with intro, body paragraphs, and conclusion. Use clear language." placeholder="e.g. Write an essay about the impact of social media on mental health (500 words)" label="Generated Essay" btnLabel="Write Essay" inputLabel="Essay Topic & Requirements" />;
}
function AIEmail() {
  return <AITool systemPrompt="You are a professional email writer. Write clear, concise, professional emails with proper subject line, greeting, body, and sign-off." placeholder="e.g. Write a follow-up email to a client who hasn't replied in 3 days about a project proposal." label="Generated Email" btnLabel="Write Email" inputLabel="Describe the email you need" />;
}
function AICode() {
  return <AITool systemPrompt="You are an expert programmer. Write clean, well-commented code. Include explanations. Support all languages." placeholder="e.g. Write a Python function that sorts a list of dictionaries by a key." label="Generated Code" btnLabel="Generate Code" inputLabel="Describe what you need" />;
}
function AIResume() {
  return <AITool systemPrompt="You are a professional resume writer. Create ATS-friendly resumes with proper sections: Summary, Experience, Education, Skills. Format with clear headings." placeholder="e.g. I'm a fresh computer science graduate with Python, React, and machine learning skills looking for a software engineer role." label="Generated Resume" btnLabel="Build Resume" inputLabel="Your background & target role" />;
}
function AISummarizer() {
  return <AITool systemPrompt="You are an expert at summarizing text. Create concise, clear summaries that capture key points. Use bullet points for clarity." placeholder="Paste your notes, article, or document here…" label="Summary" btnLabel="Summarize" inputLabel="Text to Summarize" />;
}
function TextSummarizer() { return <AISummarizer />; }
function ParaphrasingTool() {
  return <AITool systemPrompt="You are a paraphrasing expert. Rewrite text in a different way while keeping the original meaning. Make it clear and natural." placeholder="Paste text to paraphrase…" label="Paraphrased Text" btnLabel="Paraphrase" inputLabel="Original Text" />;
}

// --- TYPING SPEED TEST (Advanced) ---
const TYPING_TEXTS = [
  "The quick brown fox jumps over the lazy dog near the riverbank where the trees sway gently in the breeze.",
  "Technology has transformed the way we communicate, learn, and work in ways that were unimaginable just decades ago.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts in every endeavor of life.",
  "Programming is the art of telling another human what one wants the computer to do in a precise and logical manner.",
  "The ability to focus and concentrate is perhaps the most critical skill in the digital age of constant distraction.",
];

const KB_ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['Z','X','C','V','B','N','M'],
];

function TypingTest() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [textIdx, setTextIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [keyErrors, setKeyErrors] = useState({});
  const [burstWpm, setBurstWpm] = useState(0);
  const [consistency, setConsistency] = useState(100);
  const [wpmHistory, setWpmHistory] = useState([]);
  const [theme, setTheme] = useState('modern');
  const [correctionLatencies, setCorrectionLatencies] = useState([]);
  const [lastErrTime, setLastErrTime] = useState(null);
  const [personalBest, setPersonalBest] = useState(() => { try { return +localStorage.getItem('th_pb_wpm')||0; } catch { return 0; } });
  const inputRef = useRef();
  const timerRef = useRef();
  const wpmSnapRef = useRef([]);
  const text = TYPING_TEXTS[textIdx];

  useEffect(() => {
    if (started && !finished) {
      timerRef.current = setInterval(() => {
        const now = Date.now();
        setElapsed(now - startTime);
        const secs = (now-startTime)/60000;
        if (secs > 0) {
          const live = Math.round((typed.trim().split(/\s+/).filter(Boolean).length)/secs);
          wpmSnapRef.current.push(live);
          setWpmHistory([...wpmSnapRef.current]);
          if (wpmSnapRef.current.length >= 2) {
            const avg = wpmSnapRef.current.reduce((a,b)=>a+b,0)/wpmSnapRef.current.length;
            const variance = wpmSnapRef.current.reduce((a,b)=>a+Math.pow(b-avg,2),0)/wpmSnapRef.current.length;
            setConsistency(Math.max(0, Math.round(100 - Math.sqrt(variance)/Math.max(1,avg)*100)));
          }
        }
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, finished, startTime, typed]);

  const handleInput = (e) => {
    const val = e.target.value;
    if (!started && val.length === 1) { setStarted(true); setStartTime(Date.now()); }
    setTyped(val);
    // Track errors per key
    const latestChar = val[val.length-1];
    const expected = text[val.length-1];
    if (latestChar && expected && latestChar !== expected) {
      setKeyErrors(prev => ({ ...prev, [expected.toUpperCase()]: (prev[expected.toUpperCase()]||0)+1 }));
      setLastErrTime(Date.now());
    }
    // Correction latency
    if (val.length < typed.length && lastErrTime) {
      setCorrectionLatencies(prev => [...prev, Date.now()-lastErrTime]);
      setLastErrTime(null);
    }
    const correct = val.split('').filter((c,i) => c === text[i]).length;
    setAccuracy(val.length ? Math.round((correct/val.length)*100) : 100);
    if (val.length >= text.length) {
      clearInterval(timerRef.current);
      setFinished(true);
      const mins = (Date.now()-startTime)/60000;
      const finalWpm = Math.round((text.split(' ').length)/mins);
      setWpm(finalWpm);
      const snaps = wpmSnapRef.current;
      if (snaps.length >= 3) {
        const thirds = Math.ceil(snaps.length/3);
        setBurstWpm(Math.max(...snaps.slice(-thirds)));
      }
      if (finalWpm > personalBest) {
        setPersonalBest(finalWpm);
        try { localStorage.setItem('th_pb_wpm', finalWpm); } catch {}
      }
    }
  };

  const reset = () => {
    setStarted(false); setFinished(false); setTyped('');
    setStartTime(null); setElapsed(0); setWpm(0); setAccuracy(100);
    setKeyErrors({}); setBurstWpm(0); setConsistency(100);
    setWpmHistory([]); wpmSnapRef.current = [];
    clearInterval(timerRef.current);
    setTextIdx((textIdx+1)%TYPING_TEXTS.length);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const elapsedSec = Math.floor(elapsed/1000);
  const liveWpm = startTime && !finished ? Math.round((typed.trim().split(/\s+/).filter(Boolean).length)/Math.max(0.001,(Date.now()-startTime)/60000)) : wpm;
  const ghostProgress = personalBest > 0 && started ? Math.min(100, (liveWpm/personalBest)*100) : 0;
  const avgCorrectionMs = correctionLatencies.length > 0 ? Math.round(correctionLatencies.reduce((a,b)=>a+b,0)/correctionLatencies.length) : 0;

  const maxErr = Math.max(1, ...Object.values(keyErrors));
  const errColor = (k) => {
    const count = keyErrors[k]||0;
    if (!count) return theme==='retro'?'#2a2a1a':'var(--bg)';
    const intensity = count/maxErr;
    const r = Math.round(255*intensity); const g = Math.round(220*(1-intensity*0.8));
    return `rgb(${r},${g},80)`;
  };

  const isRetro = theme === 'retro';
  const panelStyle = isRetro ? {background:'#1a1509',color:'#e8d5a0',border:'2px solid #5a4a1a',borderRadius:14,boxShadow:'0 0 30px rgba(200,160,40,0.2)'} : {};

  return (
    <div className="tool-panel" style={panelStyle}>
      {/* Theme toggle */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
        <div style={{fontSize:13,fontWeight:700,color:isRetro?'#d4a54a':'var(--text)'}}>⌨️ Typing Speed Test</div>
        <div style={{display:'flex',gap:6}}>
          <button onClick={()=>setTheme('modern')} style={{padding:'4px 12px',borderRadius:999,fontSize:11,fontWeight:700,border:`1.5px solid ${theme==='modern'?'#6366f1':'var(--border)'}`,background:theme==='modern'?'#6366f1':'transparent',color:theme==='modern'?'white':'var(--text-muted)',cursor:'pointer',fontFamily:'Poppins'}}>Modern</button>
          <button onClick={()=>setTheme('retro')} style={{padding:'4px 12px',borderRadius:999,fontSize:11,fontWeight:700,border:`1.5px solid ${theme==='retro'?'#d4a54a':'#5a4a1a'}`,background:theme==='retro'?'#d4a54a':'transparent',color:theme==='retro'?'#1a1509':'#c8a050',cursor:'pointer',fontFamily:'Poppins'}}>🎬 90s Retro</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{marginBottom:14}}>
        <div className="stat-card" style={isRetro?{background:'#2a2010',border:'1px solid #5a4a1a'}:{}}><div className="stat-card-num" style={{color:isRetro?'#d4a54a':'#6366f1'}}>{liveWpm||0}</div><div className="stat-card-label" style={isRetro?{color:'#a08030'}:{}}>WPM</div></div>
        <div className="stat-card" style={isRetro?{background:'#2a2010',border:'1px solid #5a4a1a'}:{}}><div className="stat-card-num" style={{color:isRetro?'#6aaa4a':'#10b981'}}>{accuracy}%</div><div className="stat-card-label" style={isRetro?{color:'#a08030'}:{}}>Accuracy</div></div>
        <div className="stat-card" style={isRetro?{background:'#2a2010',border:'1px solid #5a4a1a'}:{}}><div className="stat-card-num" style={{color:isRetro?'#c87a2a':'#f59e0b'}}>{elapsedSec}s</div><div className="stat-card-label" style={isRetro?{color:'#a08030'}:{}}>Time</div></div>
        <div className="stat-card" style={isRetro?{background:'#2a2010',border:'1px solid #5a4a1a'}:{}}><div className="stat-card-num" style={{color:isRetro?'#7a9ad4':'#3b82f6'}}>{personalBest}</div><div className="stat-card-label" style={isRetro?{color:'#a08030'}:{}}>Best WPM</div></div>
      </div>

      {/* Ghost mode bar */}
      {personalBest > 0 && started && (
        <div style={{marginBottom:10}}>
          <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:4,display:'flex',justifyContent:'space-between'}}>
            <span>👻 Ghost (your best {personalBest} WPM)</span>
            <span>{liveWpm} vs {personalBest} WPM</span>
          </div>
          <div style={{position:'relative',height:8,background:'var(--bg)',borderRadius:999,overflow:'hidden',border:'1px solid var(--border)'}}>
            <div style={{position:'absolute',height:'100%',background:'rgba(139,92,246,0.3)',borderRadius:999,width:`${ghostProgress}%`,transition:'width 0.5s'}} />
            <div style={{position:'absolute',height:'100%',background:'#6366f1',borderRadius:999,width:`${Math.min(100,(typed.length/text.length)*100)}%`,transition:'width 0.3s'}} />
          </div>
        </div>
      )}

      {/* Progress */}
      <div className="progress-wrap" style={{marginBottom:10}}>
        <div className="progress-bar" style={{width:`${Math.min(100,(typed.length/text.length)*100)}%`,background:isRetro?'linear-gradient(90deg,#8b6914,#d4a54a)':undefined}} />
      </div>

      {/* Text area */}
      <div className={`typing-area ${isRetro?'retro-typing':''}`} style={isRetro?{background:'#12100a',border:'1.5px solid #5a4a1a',color:'#e8d5a0',fontFamily:'monospace'}:{}} onClick={() => inputRef.current?.focus()}>
        {text.split('').map((ch, i) => {
          let cls = 'typing-char';
          if (i < typed.length) cls += typed[i] === ch ? ' correct' : ' wrong';
          if (i === typed.length) cls += ' current';
          return <span key={i} className={cls}>{ch}</span>;
        })}
      </div>
      <input ref={inputRef} style={{opacity:0,height:0,padding:0,border:'none',position:'absolute'}}
        value={typed} onChange={handleInput} disabled={finished} autoFocus />
      {!started && !finished && (
        <p style={{textAlign:'center',color:isRetro?'#a08030':'var(--text-muted)',fontSize:13,marginTop:8}}>
          {isRetro ? '📼 Insert coin to start…' : 'Click the text area or start typing to begin'}
        </p>
      )}

      {/* Keyboard Heatmap */}
      {(started || finished) && (
        <div style={{marginTop:20}}>
          <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10,display:'flex',justifyContent:'space-between'}}>
            <span>🔥 Key Error Heatmap</span>
            <span style={{fontSize:11}}>{Object.keys(keyErrors).length === 0 ? 'Perfect so far!' : `${Object.values(keyErrors).reduce((a,b)=>a+b,0)} total errors`}</span>
          </div>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
            {KB_ROWS.map((row,ri)=>(
              <div key={ri} style={{display:'flex',gap:4}}>
                {row.map(k=>(
                  <div key={k} title={`${k}: ${keyErrors[k]||0} errors`} style={{width:28,height:28,borderRadius:6,background:errColor(k),display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:700,color:keyErrors[k]?'white':isRetro?'#a08030':'var(--text-muted)',border:`1px solid ${keyErrors[k]?'transparent':'var(--border)'}`,transition:'all 0.3s',cursor:'default'}}>
                    {k}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:6,justifyContent:'center',marginTop:8,alignItems:'center',fontSize:11,color:'var(--text-muted)'}}>
            <div style={{width:12,height:12,borderRadius:3,background:'var(--bg)',border:'1px solid var(--border)'}}/>No errors
            <div style={{width:12,height:12,borderRadius:3,background:'rgb(255,200,80)'}}/>Few
            <div style={{width:12,height:12,borderRadius:3,background:'rgb(255,120,80)'}}/>Many
          </div>
        </div>
      )}

      {/* Finished results */}
      {finished && (
        <div style={{marginTop:20,background:'var(--bg)',borderRadius:14,padding:20,border:'1px solid var(--border)'}}>
          <div style={{fontSize:18,fontWeight:800,marginBottom:16,textAlign:'center'}}>
            {wpm >= personalBest ? '🏆 New Personal Best!' : '🎉 Test Complete!'}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(110px,1fr))',gap:10,marginBottom:16}}>
            {[
              ['WPM', wpm, '#6366f1'],
              ['Accuracy', accuracy+'%', '#10b981'],
              ['Consistency', consistency+'%', '#3b82f6'],
              ['Burst WPM', burstWpm||wpm, '#f59e0b'],
              ['Errors', Object.values(keyErrors).reduce((a,b)=>a+b,0), '#ef4444'],
              ['Correction Latency', avgCorrectionMs ? avgCorrectionMs+'ms' : 'N/A', '#8b5cf6'],
            ].map(([label,val,color])=>(
              <div key={label} style={{textAlign:'center',padding:'10px',background:'white',borderRadius:10,border:'1px solid var(--border)'}}>
                <div style={{fontSize:20,fontWeight:800,color}}>{val}</div>
                <div style={{fontSize:10,color:'var(--text-muted)',fontWeight:600,marginTop:2}}>{label}</div>
              </div>
            ))}
          </div>
          {wpmHistory.length > 4 && (
            <div style={{marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:'var(--text-muted)',marginBottom:6}}>WPM OVER TIME</div>
              <div style={{display:'flex',alignItems:'flex-end',gap:2,height:40}}>
                {wpmHistory.filter((_,i,a)=>i%(Math.ceil(a.length/20))===0).map((v,i)=>{
                  const maxV = Math.max(...wpmHistory);
                  return <div key={i} style={{flex:1,minWidth:4,background:'#6366f1',borderRadius:'2px 2px 0 0',height:`${Math.round((v/Math.max(1,maxV))*40)}px`,opacity:0.7}} title={`${v} WPM`} />;
                })}
              </div>
            </div>
          )}
          <div style={{textAlign:'center'}}>
            <button className="btn btn-primary" onClick={reset}>Try Again →</button>
          </div>
        </div>
      )}
    </div>
  );
}


// --- POMODORO TIMER ---
function PomodoroTimer() {
  const MODES = { Pomodoro: 25*60, 'Short Break': 5*60, 'Long Break': 15*60 };
  const [mode, setMode] = useState('Pomodoro');
  const [secs, setSecs] = useState(MODES['Pomodoro']);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [addingTask, setAddingTask] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [estPomodoros, setEstPomodoros] = useState(1);
  const [activeTask, setActiveTask] = useState(null);
  const [showTaskMenu, setShowTaskMenu] = useState(false);
  const [taskNote, setTaskNote] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const timerRef = useRef();
  const menuRef = useRef();

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setSecs(s => {
          if (s <= 1) { clearInterval(timerRef.current); setRunning(false); if (mode==='Pomodoro') setSessions(n=>n+1); return 0; }
          return s-1;
        });
      }, 1000);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running, mode]);

  useEffect(() => {
    const handler = e => { if (!menuRef.current?.contains(e.target)) setShowTaskMenu(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const changeMode = (m) => { setMode(m); setSecs(MODES[m]); setRunning(false); };
  const reset = () => { setSecs(MODES[mode]); setRunning(false); };
  const m = String(Math.floor(secs/60)).padStart(2,'0');
  const s = String(secs%60).padStart(2,'0');
  const pct = ((MODES[mode]-secs)/MODES[mode])*100;

  const saveTask = () => {
    if (!taskText.trim()) return;
    setTasks(t=>[...t,{id:Date.now(),text:taskText,est:estPomodoros,done:0,finished:false,note:taskNote}]);
    setTaskText(''); setEstPomodoros(1); setTaskNote(''); setAddingTask(false); setShowNoteInput(false);
  };

  const toggleTask = (id) => setTasks(t=>t.map(x=>x.id===id?{...x,finished:!x.finished}:x));
  const deleteTask = (id) => { setTasks(t=>t.filter(x=>x.id!==id)); if(activeTask===id) setActiveTask(null); };
  const incPomodoro = (id) => setTasks(t=>t.map(x=>x.id===id?{...x,done:Math.min(x.done+1,x.est)}:x));

  const MENU_ACTIONS = [
    {icon:'🗑️',label:'Clear finished tasks',action:()=>setTasks(t=>t.filter(x=>!x.finished))},
    {icon:'📋',label:'Use Template',action:()=>setTasks([{id:Date.now(),text:'Deep Work Session',est:4,done:0,finished:false,note:''},{id:Date.now()+1,text:'Email & Communication',est:1,done:0,finished:false,note:''},{id:Date.now()+2,text:'Planning & Review',est:1,done:0,finished:false,note:''}])},
    {icon:'📥🔒',label:'Import from Todoist',action:()=>alert('Premium feature — connect Todoist API'),locked:true},
    {icon:'✅',label:'Clear act. pomodoros',action:()=>setTasks(t=>t.map(x=>({...x,done:0})))},
    {icon:'📦🔒',label:'Hide tasks',action:()=>{},locked:true},
    {icon:'🗑️',label:'Clear all tasks',action:()=>setTasks([]),divider:true},
  ];

  const modeColors = {Pomodoro:'#ef4444','Short Break':'#10b981','Long Break':'#3b82f6'};
  const accentColor = modeColors[mode];

  return (
    <div className="tool-panel" style={{padding:0,overflow:'hidden'}}>
      {/* Timer Section */}
      <div style={{background:`linear-gradient(135deg, ${accentColor}18, ${accentColor}08)`,padding:'28px 24px 24px',textAlign:'center',borderBottom:'1px solid var(--border)'}}>
        {/* Mode tabs */}
        <div style={{display:'flex',gap:4,justifyContent:'center',marginBottom:20,background:'rgba(0,0,0,0.06)',borderRadius:12,padding:4,width:'fit-content',margin:'0 auto 20px'}}>
          {Object.keys(MODES).map(k=>(
            <button key={k} onClick={()=>changeMode(k)} style={{padding:'7px 16px',borderRadius:9,fontSize:13,fontWeight:600,border:'none',cursor:'pointer',fontFamily:'Poppins',background:mode===k?'white':' transparent',color:mode===k?accentColor:'var(--text-muted)',boxShadow:mode===k?'0 2px 8px rgba(0,0,0,0.1)':'none',transition:'all 0.2s'}}>
              {k}
            </button>
          ))}
        </div>

        {/* Big timer */}
        <div style={{fontSize:72,fontWeight:800,fontVariantNumeric:'tabular-nums',color:accentColor,letterSpacing:-3,lineHeight:1,marginBottom:8}}>
          {m}:{s}
        </div>

        {/* Progress bar */}
        <div style={{width:'100%',height:4,background:'rgba(0,0,0,0.08)',borderRadius:999,overflow:'hidden',margin:'16px 0'}}>
          <div style={{height:'100%',borderRadius:999,background:accentColor,width:`${pct}%`,transition:'width 0.5s linear'}} />
        </div>

        {/* Controls */}
        <div style={{display:'flex',gap:10,justifyContent:'center',alignItems:'center'}}>
          <button onClick={reset} style={{background:'none',border:`1.5px solid ${accentColor}44`,borderRadius:999,padding:'8px 16px',cursor:'pointer',fontSize:13,fontWeight:600,color:accentColor,fontFamily:'Poppins'}}>↺ Reset</button>
          <button onClick={()=>setRunning(r=>!r)} style={{background:accentColor,color:'white',border:'none',borderRadius:999,padding:'12px 36px',fontSize:16,fontWeight:800,cursor:'pointer',fontFamily:'Poppins',letterSpacing:1,boxShadow:`0 4px 16px ${accentColor}44`,transition:'all 0.2s'}}>
            {running ? '⏸ PAUSE' : '▶ START'}
          </button>
          <div style={{display:'flex',gap:4,alignItems:'center',background:'rgba(0,0,0,0.06)',borderRadius:999,padding:'6px 12px'}}>
            <span style={{fontSize:13}}>🍅</span>
            <span style={{fontWeight:700,fontSize:14,color:accentColor}}>#{sessions+1}</span>
          </div>
        </div>
      </div>

      {/* Tasks Section */}
      <div style={{padding:'20px 24px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
          <span style={{fontWeight:700,fontSize:15}}>Tasks</span>
          <div style={{position:'relative'}} ref={menuRef}>
            <button onClick={()=>setShowTaskMenu(s=>!s)} style={{background:'none',border:'none',cursor:'pointer',fontSize:20,color:'var(--text-muted)',padding:'4px 8px',borderRadius:8,lineHeight:1}} title="Task menu">⋮</button>
            {showTaskMenu && (
              <div style={{position:'absolute',right:0,top:'100%',background:'white',border:'1px solid var(--border)',borderRadius:14,boxShadow:'0 8px 28px rgba(0,0,0,0.12)',zIndex:100,minWidth:220,overflow:'hidden',animation:'scaleIn 0.15s ease'}}>
                {MENU_ACTIONS.map((a,i)=>(
                  <div key={i}>
                    {a.divider && <div style={{height:1,background:'var(--border)',margin:'4px 0'}} />}
                    <div onClick={()=>{a.action();setShowTaskMenu(false);}} style={{padding:'11px 16px',cursor:'pointer',display:'flex',alignItems:'center',gap:10,fontSize:13,color:a.label.includes('Clear all')?'#ef4444':'#1a1d27',fontWeight:500,transition:'background 0.15s'}} onMouseOver={e=>e.currentTarget.style.background='#f8fafc'} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                      <span style={{fontSize:16}}>{a.icon.split('🔒')[0]}</span>
                      <span style={{flex:1}}>{a.label.replace('🔒','')}</span>
                      {a.locked && <span style={{fontSize:10,background:'#fef3c7',color:'#92400e',padding:'2px 6px',borderRadius:4,fontWeight:700}}>PRO</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Task list */}
        {tasks.map(task=>(
          <div key={task.id} onClick={()=>setActiveTask(task.id)} style={{border:`1.5px solid ${activeTask===task.id?accentColor:'var(--border)'}`,borderRadius:12,padding:'12px 14px',marginBottom:8,cursor:'pointer',background:activeTask===task.id?`${accentColor}08`:'white',transition:'all 0.2s'}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div onClick={e=>{e.stopPropagation();toggleTask(task.id);}} style={{width:20,height:20,borderRadius:6,border:`2px solid ${task.finished?accentColor:'var(--border)'}`,background:task.finished?accentColor:'transparent',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,cursor:'pointer',transition:'all 0.2s'}}>
                {task.finished && <span style={{color:'white',fontSize:12}}>✓</span>}
              </div>
              <span style={{flex:1,fontSize:14,fontWeight:500,textDecoration:task.finished?'line-through':'none',color:task.finished?'var(--text-muted)':'var(--text)'}}>{task.text}</span>
              <div style={{display:'flex',alignItems:'center',gap:6,flexShrink:0}}>
                <div style={{display:'flex',gap:2}}>
                  {Array.from({length:task.est}).map((_,i)=>(
                    <div key={i} onClick={e=>{e.stopPropagation();if(i===task.done) incPomodoro(task.id);}} style={{width:8,height:8,borderRadius:999,background:i<task.done?accentColor:`${accentColor}30`,cursor:'pointer',transition:'all 0.2s'}} />
                  ))}
                </div>
                <span style={{fontSize:11,color:'var(--text-muted)',fontWeight:600}}>{task.done}/{task.est}</span>
                <button onClick={e=>{e.stopPropagation();deleteTask(task.id);}} style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)',fontSize:14,padding:'0 2px',opacity:0.5}} onMouseOver={e=>e.target.style.opacity=1} onMouseOut={e=>e.target.style.opacity=0.5}>✕</button>
              </div>
            </div>
            {task.note && <div style={{fontSize:11,color:'var(--text-muted)',marginTop:5,marginLeft:30}}>{task.note}</div>}
          </div>
        ))}

        {/* Add Task */}
        {!addingTask ? (
          <div onClick={()=>setAddingTask(true)} style={{border:'2px dashed var(--border)',borderRadius:12,padding:'14px',textAlign:'center',cursor:'pointer',color:'var(--text-muted)',fontSize:13,fontWeight:500,transition:'all 0.2s',display:'flex',alignItems:'center',justifyContent:'center',gap:8}} onMouseOver={e=>{e.currentTarget.style.borderColor=accentColor;e.currentTarget.style.color=accentColor;}} onMouseOut={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text-muted)';}}>
            <span style={{fontSize:18,lineHeight:1}}>+</span> Add Task
          </div>
        ) : (
          <div style={{border:'1.5px solid var(--border)',borderRadius:14,overflow:'hidden',boxShadow:'var(--shadow-sm)'}}>
            <div style={{padding:'14px 16px'}}>
              <input autoFocus type="text" value={taskText} onChange={e=>setTaskText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&saveTask()} placeholder="What are you working on?" style={{border:'none',outline:'none',width:'100%',fontSize:15,fontFamily:'Poppins',fontWeight:500,background:'transparent',color:'var(--text)'}} />
              <div style={{display:'flex',alignItems:'center',gap:12,marginTop:12}}>
                <span style={{fontSize:12,color:'var(--text-muted)',fontWeight:600}}>Est Pomodoros</span>
                <div style={{display:'flex',alignItems:'center',gap:6,background:'var(--bg)',borderRadius:8,padding:'4px 8px'}}>
                  <button onClick={()=>setEstPomodoros(p=>Math.max(1,p-1))} style={{background:'none',border:'none',cursor:'pointer',fontSize:16,color:'var(--text-muted)',lineHeight:1,fontFamily:'Poppins'}}>−</button>
                  <span style={{fontWeight:700,fontSize:14,minWidth:16,textAlign:'center'}}>{estPomodoros}</span>
                  <button onClick={()=>setEstPomodoros(p=>p+1)} style={{background:'none',border:'none',cursor:'pointer',fontSize:16,color:'var(--text-muted)',lineHeight:1,fontFamily:'Poppins'}}>+</button>
                </div>
              </div>
              {showNoteInput && <textarea value={taskNote} onChange={e=>setTaskNote(e.target.value)} placeholder="Add a note…" style={{marginTop:10,minHeight:60,fontSize:13}} />}
              <div style={{display:'flex',gap:12,marginTop:10}}>
                <button onClick={()=>setShowNoteInput(n=>!n)} style={{background:'none',border:'none',cursor:'pointer',fontSize:12,color:'var(--text-muted)',fontFamily:'Poppins',padding:0}}>+ Add Note</button>
                <button style={{background:'none',border:'none',cursor:'pointer',fontSize:12,color:'var(--text-muted)',fontFamily:'Poppins',padding:0}}>+ Add Project</button>
              </div>
            </div>
            <div style={{padding:'10px 16px',background:'var(--bg)',borderTop:'1px solid var(--border)',display:'flex',justifyContent:'flex-end',gap:8}}>
              <button onClick={()=>{setAddingTask(false);setTaskText('');setTaskNote('');setShowNoteInput(false);}} style={{background:'none',border:'none',cursor:'pointer',fontSize:13,fontWeight:600,color:'var(--text-muted)',fontFamily:'Poppins',padding:'6px 14px'}}>Cancel</button>
              <button onClick={saveTask} style={{background:'#1a1d27',color:'white',border:'none',borderRadius:8,padding:'8px 20px',fontSize:13,fontWeight:700,cursor:'pointer',fontFamily:'Poppins'}}>Save</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- STUDY TIMER ---
function StudyTimer() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sessions, setSessions] = useState([]);
  const [label, setLabel] = useState('Study Session');
  const startRef = useRef(null);
  const timerRef = useRef();

  useEffect(() => {
    if (running) {
      startRef.current = Date.now() - elapsed * 1000;
      timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now()-startRef.current)/1000)), 500);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const stop = () => {
    setRunning(false);
    if (elapsed > 0) setSessions(s => [...s, { label, elapsed, time: new Date().toLocaleTimeString() }]);
    setElapsed(0);
  };

  const fmt = (s) => `${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor((s%3600)/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const total = sessions.reduce((a,s) => a+s.elapsed, 0);

  return (
    <div className="tool-panel">
      <div className="form-group">
        <label className="label">Session Label</label>
        <input type="text" value={label} onChange={e => setLabel(e.target.value)} placeholder="e.g. Math Chapter 5" />
      </div>
      <div style={{textAlign:'center',margin:'20px 0'}}>
        <div style={{fontSize:52,fontWeight:800,fontVariantNumeric:'tabular-nums',color:'#6366f1'}}>{fmt(elapsed)}</div>
      </div>
      <div className="flex gap-8" style={{justifyContent:'center',marginBottom:24}}>
        <button className="btn btn-primary" onClick={() => setRunning(r => !r)}>{running ? '⏸ Pause' : '▶ Start'}</button>
        <button className="btn btn-secondary" onClick={stop} disabled={!elapsed}>⏹ Stop & Save</button>
      </div>
      {sessions.length > 0 && (
        <div>
          <div className="label">Session History</div>
          {sessions.map((s,i) => (
            <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 14px',background:'var(--bg)',borderRadius:10,marginBottom:8,fontSize:13}}>
              <span style={{fontWeight:600}}>{s.label}</span>
              <span style={{color:'var(--text-muted)'}}>{s.time}</span>
              <span style={{color:'#6366f1',fontWeight:700}}>{fmt(s.elapsed)}</span>
            </div>
          ))}
          <div style={{textAlign:'right',fontWeight:700,color:'#6366f1',marginTop:8}}>Total: {fmt(total)}</div>
        </div>
      )}
    </div>
  );
}

