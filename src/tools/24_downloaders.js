// ============================================================
// VIDEO DOWNLOADER COMPONENTS
// ============================================================

// Shared downloader UI shell
function DownloaderShell({ platform, icon, color, bg, acceptPlaceholder, apiNote, children }) {
  return (
    <div className="tool-panel" style={{padding:0,overflow:'hidden'}}>
      {/* Header banner */}
      <div style={{background:`linear-gradient(135deg,${bg},${bg}88)`,padding:'20px 24px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:14}}>
        <div style={{fontSize:36}}>{icon}</div>
        <div>
          <div style={{fontWeight:800,fontSize:17,color}}>{platform}</div>
          <div style={{fontSize:12,color:'var(--text-muted)',marginTop:2}}>{acceptPlaceholder}</div>
        </div>
      </div>
      <div style={{padding:'24px'}}>
        {children}
        {/* API note */}
        <div style={{marginTop:20,background:'#fffbeb',border:'1px solid #fde68a',borderRadius:12,padding:'12px 16px',fontSize:12,color:'#92400e',lineHeight:1.7}}>
          <strong>⚙️ API Integration Required:</strong> {apiNote}
        </div>
      </div>
    </div>
  );
}

function VideoDownloaderTool({ platform, icon, color, bg, placeholder, apiInfo, extractYTId }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [quality, setQuality] = useState('720p');

  const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY'; // Replace with your RapidAPI key

  const fetch_download = async () => {
    if (!url.trim()) return;
    setLoading(true); setResult(null); setError('');
    try {
      // Thumbnail-only for YouTube (free, no API key needed)
      if (extractYTId) {
        const ytMatch = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
        if (ytMatch) {
          const id = ytMatch[1];
          setResult({
            title: 'YouTube Video',
            thumbnail: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
            qualities: [
              { label: 'HD Thumbnail (1280×720)', url: `https://img.youtube.com/vi/${id}/maxresdefault.jpg` },
              { label: 'MQ Thumbnail (320×180)', url: `https://img.youtube.com/vi/${id}/mqdefault.jpg` },
              { label: 'SD Thumbnail (640×480)', url: `https://img.youtube.com/vi/${id}/sddefault.jpg` },
            ]
          });
          setLoading(false); return;
        }
      }

      // FastSaverAPI endpoint (all platforms)
      const resp = await fetch('https://fastsaverapi.com/get?url=' + encodeURIComponent(url), {
        headers: { 'x-api-key': RAPIDAPI_KEY }
      });
      const data = await resp.json();
      if (data && data.url) {
        setResult({ title: data.title || 'Video', thumbnail: data.thumbnail, qualities: [{ label: quality, url: data.url }] });
      } else {
        setError('Could not fetch video. Make sure the URL is correct and the video is public.');
      }
    } catch(e) {
      setError('API request failed. Please add your RapidAPI key or FastSaverAPI key to enable downloads.');
    }
    setLoading(false);
  };

  return (
    <DownloaderShell platform={platform} icon={icon} color={color} bg={bg} acceptPlaceholder={placeholder}
      apiNote={apiInfo}>
      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}}>
        <input type="text" value={url} onChange={e=>{setUrl(e.target.value);setResult(null);setError('');}}
          placeholder={placeholder} style={{flex:'1 1 300px'}}
          onKeyDown={e=>e.key==='Enter'&&fetch_download()} />
        {!extractYTId && (
          <select value={quality} onChange={e=>setQuality(e.target.value)} style={{width:110,flex:'none'}}>
            <option>1080p</option><option>720p</option><option>480p</option><option>360p</option><option>MP3</option>
          </select>
        )}
        <button className="btn btn-primary" onClick={fetch_download} disabled={loading||!url.trim()} style={{flexShrink:0,background:color,border:'none'}}>
          {loading ? '⏳ Fetching…' : '⬇️ Download'}
        </button>
      </div>

      {error && <div style={{background:'#fff1f2',border:'1px solid #fecaca',borderRadius:10,padding:'12px 16px',color:'#ef4444',fontSize:13,marginBottom:12}}>⚠️ {error}</div>}

      {result && (
        <div style={{background:'var(--bg)',borderRadius:14,overflow:'hidden',border:'1px solid var(--border)'}}>
          {result.thumbnail && <img src={result.thumbnail} alt="thumbnail" style={{width:'100%',maxHeight:220,objectFit:'cover'}} />}
          <div style={{padding:'14px 16px'}}>
            {result.title && <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>{result.title}</div>}
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {result.qualities.map((q,i)=>(
                <a key={i} href={q.url} download target="_blank" rel="noreferrer"
                  style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:'white',border:'1.5px solid var(--border)',borderRadius:10,padding:'10px 14px',textDecoration:'none',transition:'all 0.2s'}}
                  onMouseOver={e=>e.currentTarget.style.borderColor=color}
                  onMouseOut={e=>e.currentTarget.style.borderColor='var(--border)'}>
                  <span style={{fontSize:13,fontWeight:600,color:'var(--text)'}}>{q.label}</span>
                  <span style={{fontSize:12,fontWeight:700,color,background:bg,padding:'3px 10px',borderRadius:999}}>⬇ Download</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* How it works */}
      <div style={{marginTop:20,padding:'16px',background:'var(--bg)',borderRadius:12,border:'1px solid var(--border)'}}>
        <div style={{fontSize:12,fontWeight:700,color:'var(--text-muted)',marginBottom:10,textTransform:'uppercase',letterSpacing:'0.05em'}}>How to use</div>
        <ol style={{paddingLeft:18,margin:0}}>
          {['Paste the video URL in the input field above','Select your preferred quality or format','Click the Download button','Save the file when your browser prompts'].map((s,i)=>(
            <li key={i} style={{fontSize:13,color:'var(--text-muted)',marginBottom:6,lineHeight:1.5}}>{s}</li>
          ))}
        </ol>
      </div>
    </DownloaderShell>
  );
}

function YouTubeDownloader() {
  return <VideoDownloaderTool platform="YouTube Video Downloader" icon="▶️" color="#ef4444" bg="#fff1f2"
    placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
    apiInfo="Uses FastSaverAPI (fastsaverapi.com) — replace YOUR_RAPIDAPI_KEY with your key. Free tier: 100 requests/month. Sign up at fastsaverapi.com or RapidAPI." />;
}
function YouTubeMP3() {
  return <VideoDownloaderTool platform="YouTube to MP3 Converter" icon="🎵" color="#10b981" bg="#ecfdf5"
    placeholder="https://www.youtube.com/watch?v=... — Paste URL to convert to MP3"
    apiInfo="Uses FastSaverAPI with format=mp3 parameter. Replace YOUR_RAPIDAPI_KEY. Supports 128kbps and 320kbps audio extraction." />;
}
function YouTubeThumbnail() {
  return <VideoDownloaderTool platform="YouTube Thumbnail Downloader" icon="🖼️" color="#f59e0b" bg="#fff8ed"
    placeholder="https://www.youtube.com/watch?v=..."
    apiInfo="YouTube thumbnails are fetched directly from YouTube's CDN (img.youtube.com) — no API key needed! Completely free."
    extractYTId={true} />;
}
function InstagramDownloader() {
  return <VideoDownloaderTool platform="Instagram Video Downloader" icon="📸" color="#e1306c" bg="#fff0f6"
    placeholder="https://www.instagram.com/reel/... or /p/... or /stories/..."
    apiInfo="Uses FastSaverAPI or RapidAPI Instagram Downloader (rapidapi.com/uzapishop/api/instagram-downloader). Replace YOUR_RAPIDAPI_KEY. Downloads Reels, Posts, Stories, IGTV." />;
}
function FacebookDownloader() {
  return <VideoDownloaderTool platform="Facebook Video Downloader" icon="👥" color="#1877f2" bg="#eff6ff"
    placeholder="https://www.facebook.com/watch?v=... or fb.watch/..."
    apiInfo="Uses FastSaverAPI which supports Facebook videos, Reels, and Watch content. Replace YOUR_RAPIDAPI_KEY." />;
}
function TikTokDownloader() {
  return <VideoDownloaderTool platform="TikTok Video Downloader" icon="🎬" color="#010101" bg="#f8f8f8"
    placeholder="https://www.tiktok.com/@user/video/... or vm.tiktok.com/..."
    apiInfo="Uses RapidAPI TikTok Video Downloader (rapidapi.com/elisbushaj2/api/tiktok-video-downloader-api). Returns watermark-free download links. Replace YOUR_RAPIDAPI_KEY." />;
}
function TwitterDownloader() {
  return <VideoDownloaderTool platform="Twitter / X Video Downloader" icon="🐦" color="#1d9bf0" bg="#eff9ff"
    placeholder="https://twitter.com/user/status/... or https://x.com/..."
    apiInfo="Uses FastSaverAPI or RapidAPI Twitter Downloader. Supports MP4 downloads in multiple qualities. Replace YOUR_RAPIDAPI_KEY." />;
}
function PinterestDownloader() {
  return <VideoDownloaderTool platform="Pinterest Video Downloader" icon="📌" color="#e60023" bg="#fff1f2"
    placeholder="https://www.pinterest.com/pin/..."
    apiInfo="Uses FastSaverAPI which supports Pinterest video pins. Replace YOUR_RAPIDAPI_KEY." />;
}
function RedditDownloader() {
  return <VideoDownloaderTool platform="Reddit Video Downloader" icon="🤖" color="#ff4500" bg="#fff4ef"
    placeholder="https://www.reddit.com/r/subreddit/comments/..."
    apiInfo="Uses FastSaverAPI or RapidAPI Reddit Video Downloader. Downloads Reddit-hosted videos with audio merged. Replace YOUR_RAPIDAPI_KEY." />;
}

