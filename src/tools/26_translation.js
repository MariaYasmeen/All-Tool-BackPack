// ============================================================
// TRANSLATION TOOLS
// ============================================================

const LANG_LIST = [
  ['auto','Auto-detect'],['en','English'],['ar','Arabic'],['zh','Chinese'],
  ['fr','French'],['de','German'],['hi','Hindi'],['id','Indonesian'],
  ['it','Italian'],['ja','Japanese'],['ko','Korean'],['nl','Dutch'],
  ['pl','Polish'],['pt','Portuguese'],['ru','Russian'],['es','Spanish'],
  ['tr','Turkish'],['uk','Ukrainian'],['ur','Urdu'],['vi','Vietnamese'],
];

function TextTranslator() {
  const [input, setInput] = useState('');
  const [from, setFrom] = useState('auto');
  const [to, setTo] = useState('es');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [detectedLang, setDetectedLang] = useState('');
  const { copy, toast, clearToast } = useCopy();
  const [charCount, setCharCount] = useState(0);

  const translate = async () => {
    if (!input.trim()) return;
    setLoading(true); setOutput(''); setDetectedLang('');
    try {
      // LibreTranslate public endpoint — free, no key needed for basic use
      const res = await fetch('https://libretranslate.com/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ q: input, source: from, target: to, format: 'text' })
      });
      const data = await res.json();
      if (data.translatedText) {
        setOutput(data.translatedText);
        if (data.detectedLanguage?.language) {
          const lang = LANG_LIST.find(l=>l[0]===data.detectedLanguage.language);
          setDetectedLang(lang?lang[1]:data.detectedLanguage.language);
        }
      } else if (data.error) {
        setOutput('Error: ' + data.error + '\n\nTip: LibreTranslate rate-limits heavy usage. For production, get an API key at libretranslate.com or self-host.');
      }
    } catch {
      setOutput('Translation failed. LibreTranslate may be temporarily unavailable. Try again in a moment.');
    }
    setLoading(false);
  };

  const swap = () => {
    if (from === 'auto') return;
    const tmp = from; setFrom(to); setTo(tmp);
    setInput(output); setOutput(input);
  };

  return (
    <div className="tool-panel">
      {toast && <Toast msg={toast} onDone={clearToast} />}
      <div style={{display:'flex',gap:10,marginBottom:16,alignItems:'center',flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:120}}>
          <label className="label" style={{fontSize:11}}>FROM</label>
          <select value={from} onChange={e=>setFrom(e.target.value)}>
            {LANG_LIST.map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <button onClick={swap} title="Swap languages" style={{background:'none',border:'1.5px solid var(--border)',borderRadius:10,padding:'8px 14px',cursor:'pointer',fontSize:18,color:'var(--text-muted)',marginTop:18}}>⇄</button>
        <div style={{flex:1,minWidth:120}}>
          <label className="label" style={{fontSize:11}}>TO</label>
          <select value={to} onChange={e=>setTo(e.target.value)}>
            {LANG_LIST.filter(l=>l[0]!=='auto').map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:16}}>
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
            <label className="label" style={{margin:0,fontSize:12}}>Source Text</label>
            <span style={{fontSize:11,color:'var(--text-muted)'}}>{charCount}/5000</span>
          </div>
          <textarea value={input} onChange={e=>{setInput(e.target.value);setCharCount(e.target.value.length);}} placeholder="Type or paste text to translate…" style={{minHeight:200,resize:'vertical'}} maxLength={5000} />
          {detectedLang && <div style={{fontSize:11,color:'#6366f1',marginTop:4}}>🔍 Detected: {detectedLang}</div>}
        </div>
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
            <label className="label" style={{margin:0,fontSize:12}}>Translation</label>
            {output && <button className="copy-btn" onClick={()=>copy(output,'Translation copied!')}>📋 Copy</button>}
          </div>
          <div style={{minHeight:200,background:'var(--bg)',border:'1.5px solid var(--border)',borderRadius:10,padding:'12px 16px',fontSize:14,lineHeight:1.8,color:output?'var(--text)':'var(--text-muted)',position:'relative'}}>
            {loading ? (
              <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100%',color:'var(--text-muted)'}}>
                <div style={{textAlign:'center'}}><div style={{fontSize:24,animation:'pulse 1.2s infinite'}}>🌐</div><div style={{fontSize:12,marginTop:8}}>Translating…</div></div>
              </div>
            ) : output || 'Translation will appear here…'}
          </div>
        </div>
      </div>

      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        <button className="btn btn-primary" onClick={translate} disabled={loading||!input.trim()} style={{flex:'1 0 auto'}}>
          {loading?'🌐 Translating…':'🌐 Translate'}
        </button>
        <button className="btn btn-secondary" onClick={()=>{setInput('');setOutput('');setCharCount(0);}} style={{flex:'0 0 auto'}}>Clear</button>
      </div>

      <div style={{marginTop:16,background:'var(--bg)',borderRadius:10,padding:'12px 14px',fontSize:12,color:'var(--text-muted)',lineHeight:1.7}}>
        🔓 Powered by <strong>LibreTranslate</strong> — free, open-source translation API. No API key needed for basic use. Supports 20+ languages. For high-volume use, self-host LibreTranslate or get an API key at <strong>libretranslate.com</strong>.
      </div>
    </div>
  );
}

function DocTranslator() {
  const [file, setFile] = useState(null);
  const [targetLang, setTargetLang] = useState('es');
  const [translating, setTranslating] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleFile = (e) => { setFile(e.target.files[0]); setResult(''); setError(''); };

  const translate = async () => {
    if (!file) return;
    setTranslating(true); setError(''); setResult('');
    try {
      // Read file as text (works for .txt; for PDF/DOCX you'd use a parsing library)
      const text = await file.text().catch(() => null);
      if (!text) { setError('Could not read file text. For PDF/DOCX, plain text extraction requires a backend service.'); setTranslating(false); return; }
      const chunks = [];
      const chunkSize = 3000;
      for (let i = 0; i < text.length; i += chunkSize) chunks.push(text.slice(i, i+chunkSize));
      let translated = '';
      for (const chunk of chunks) {
        const res = await fetch('https://libretranslate.com/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ q: chunk, source: 'auto', target: targetLang, format: 'text' })
        });
        const data = await res.json();
        translated += (data.translatedText || '') + '\n';
      }
      setResult(translated);
    } catch { setError('Translation failed. Please try again.'); }
    setTranslating(false);
  };

  const download = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `translated_${file?.name || 'document'}.txt`;
    a.click();
  };

  return (
    <div className="tool-panel">
      <div style={{background:'linear-gradient(135deg,#ecfeff,#cffafe)',borderRadius:12,padding:'16px',marginBottom:20,border:'1px solid #a5f3fc'}}>
        <div style={{fontWeight:700,fontSize:14,color:'#0891b2',marginBottom:4}}>📄 Document Translator</div>
        <div style={{fontSize:12,color:'#0e7490',lineHeight:1.6}}>Upload a <strong>.txt</strong> file and translate it to any language. For PDF/DOCX translation with layout preservation, a backend PDF parser (like pdf.js + LibreTranslate) is required.</div>
      </div>

      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:160}}>
          <label className="label" style={{fontSize:12}}>Target Language</label>
          <select value={targetLang} onChange={e=>setTargetLang(e.target.value)}>
            {LANG_LIST.filter(l=>l[0]!=='auto').map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <div style={{border:'2px dashed var(--border)',borderRadius:14,padding:'24px',textAlign:'center',cursor:'pointer',background:'var(--bg)',marginBottom:16}}
        onClick={()=>document.getElementById('doc-translate-upload').click()}>
        <div style={{fontSize:32,marginBottom:6}}>{file?'📄':'📤'}</div>
        <div style={{fontWeight:600,fontSize:14}}>{file?file.name:'Upload .txt file to translate'}</div>
        <div style={{fontSize:11,color:'var(--text-muted)',marginTop:2}}>Supported: .txt (PDF/DOCX support requires backend)</div>
        <input id="doc-translate-upload" type="file" accept=".txt,.md" style={{display:'none'}} onChange={handleFile} />
      </div>

      {error && <div style={{background:'#fff1f2',border:'1px solid #fecaca',borderRadius:10,padding:'10px 14px',color:'#ef4444',fontSize:13,marginBottom:12}}>⚠️ {error}</div>}

      <button className="btn btn-primary" onClick={translate} disabled={translating||!file} style={{width:'100%',justifyContent:'center',marginBottom:16}}>
        {translating?'🌐 Translating document…':'🌐 Translate Document'}
      </button>

      {result && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <label className="label" style={{margin:0}}>Translated Content</label>
            <button className="btn btn-secondary" style={{fontSize:12,padding:'6px 14px'}} onClick={download}>⬇ Download .txt</button>
          </div>
          <div style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:10,padding:'16px',fontSize:13,lineHeight:1.8,maxHeight:320,overflow:'auto',whiteSpace:'pre-wrap'}}>{result}</div>
        </div>
      )}
    </div>
  );
}

function WebsiteTranslator() {
  const [url, setUrl] = useState('');
  const [lang, setLang] = useState('es');
  const [ready, setReady] = useState(false);
  const iframeRef = useRef();

  const translateUrl = (targetUrl, targetLang) => {
    // Google Translate webpage translator (free, no API key)
    return `https://translate.google.com/translate?sl=auto&tl=${targetLang}&u=${encodeURIComponent(targetUrl)}`;
  };

  const go = () => {
    if (!url.trim()) return;
    const fullUrl = url.startsWith('http') ? url : 'https://' + url;
    setReady(true);
    setTimeout(() => {
      if (iframeRef.current) iframeRef.current.src = translateUrl(fullUrl, lang);
    }, 100);
  };

  return (
    <div className="tool-panel">
      <div style={{marginBottom:16,background:'linear-gradient(135deg,#ecfeff,#cffafe)',borderRadius:12,padding:'14px 16px',border:'1px solid #a5f3fc'}}>
        <div style={{fontWeight:700,fontSize:14,color:'#0891b2',marginBottom:2}}>🌍 Website Translator</div>
        <div style={{fontSize:12,color:'#0e7490'}}>Translate any public webpage URL using Google Translate's webpage proxy — free, no API key needed.</div>
      </div>
      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}}>
        <input type="text" value={url} onChange={e=>setUrl(e.target.value)} placeholder="e.g. wikipedia.org/wiki/Artificial_intelligence"
          style={{flex:'1 1 260px'}} onKeyDown={e=>e.key==='Enter'&&go()} />
        <select value={lang} onChange={e=>setLang(e.target.value)} style={{width:140,flex:'none'}}>
          {LANG_LIST.filter(l=>l[0]!=='auto').map(([v,l])=><option key={v} value={v}>{l}</option>)}
        </select>
        <button className="btn btn-primary" onClick={go} disabled={!url.trim()} style={{flexShrink:0}}>🌐 Translate Page</button>
      </div>
      {ready && (
        <iframe ref={iframeRef} title="Translated Page" style={{width:'100%',height:500,border:'1px solid var(--border)',borderRadius:12}} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
      )}
      {!ready && (
        <div style={{background:'var(--bg)',borderRadius:12,padding:'32px',textAlign:'center',color:'var(--text-muted)',fontSize:13}}>
          <div style={{fontSize:36,marginBottom:10}}>🌍</div>
          <div>Enter a website URL above and click Translate Page</div>
          <div style={{fontSize:11,marginTop:8}}>Powered by Google Translate webpage proxy — completely free</div>
        </div>
      )}
    </div>
  );
}

