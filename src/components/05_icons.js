// ============================================================
// SVG ICON COMPONENT
// Uses inline SVG paths — no CDN dependency, always works
// ============================================================
const SVG_ICONS = {
  // Each entry: [viewBox, paths...]  path = "d..." or ["tag", attrs]
  'pen-line':        ['0 0 24 24', ['path',{d:'M12 20h9'}],['path',{d:'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z'}]],
  'keyboard':        ['0 0 24 24', ['rect',{x:'2',y:'4',width:'20',height:'16',rx:'2'}],['path',{d:'M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10'}]],
  'graduation-cap':  ['0 0 24 24', ['path',{d:'M22 10v6M2 10l10-5 10 5-10 5z'}],['path',{d:'M6 12v5c3 3 9 3 12 0v-5'}]],
  'calculator':      ['0 0 24 24', ['rect',{x:'4',y:'2',width:'16',height:'20',rx:'2'}],['path',{d:'M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01'}]],
  'code-2':          ['0 0 24 24', ['path',{d:'m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16'}]],
  'bot':             ['0 0 24 24', ['path',{d:'M12 8V4H8'}],['rect',{width:'16',height:'12',x:'4',y:'8',rx:'2'}],['path',{d:'M2 14h2M20 14h2M15 13v2M9 13v2'}]],
  'wrench':          ['0 0 24 24', ['path',{d:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'}]],
  'bar-chart-2':     ['0 0 24 24', ['line',{x1:'18',x2:'18',y1:'20',y2:'10'}],['line',{x1:'12',x2:'12',y1:'20',y2:'4'}],['line',{x1:'6',x2:'6',y1:'20',y2:'14'}]],
  'file-text':       ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['polyline',{points:'14 2 14 8 20 8'}],['line',{x1:'16',x2:'8',y1:'13',y2:'13'}],['line',{x1:'16',x2:'8',y1:'17',y2:'17'}],['line',{x1:'10',x2:'8',y1:'9',y2:'9'}]],
  'image':           ['0 0 24 24', ['rect',{width:'18',height:'18',x:'3',y:'3',rx:'2'}],['circle',{cx:'9',cy:'9',r:'2'}],['path',{d:'m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'}]],
  'briefcase':       ['0 0 24 24', ['path',{d:'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'}],['rect',{width:'20',height:'14',x:'2',y:'6',rx:'2'}]],
  'download':        ['0 0 24 24', ['path',{d:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'}],['polyline',{points:'7 10 12 15 17 10'}],['line',{x1:'12',x2:'12',y1:'15',y2:'3'}]],
  'sparkles':        ['0 0 24 24', ['path',{d:'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z'}]],
  'globe':           ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'10'}],['path',{d:'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'}],['path',{d:'M2 12h20'}]],
  'type':            ['0 0 24 24', ['polyline',{points:'4 7 4 4 20 4 20 7'}],['line',{x1:'9',x2:'15',y1:'20',y2:'20'}],['line',{x1:'12',x2:'12',y1:'4',y2:'20'}]],
  'text-cursor':     ['0 0 24 24', ['path',{d:'M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1'}],['path',{d:'M7 22h1a4 4 0 0 0 4-4v-1'}],['path',{d:'M7 2h1a4 4 0 0 1 4 4v1'}]],
  'clock':           ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'10'}],['polyline',{points:'12 6 12 12 16 14'}]],
  'text':            ['0 0 24 24', ['path',{d:'M17 6.1H3M21 12.1H3M15.1 18H3'}]],
  'diff':            ['0 0 24 24', ['path',{d:'M12 3v14'}],['path',{d:'M5 10l7-7 7 7'}],['path',{d:'M5 21h14'}]],
  'repeat':          ['0 0 24 24', ['path',{d:'m17 2 4 4-4 4'}],['path',{d:'M3 11V9a4 4 0 0 1 4-4h14'}],['path',{d:'m7 22-4-4 4-4'}],['path',{d:'M21 13v2a4 4 0 0 1-4 4H3'}]],
  'zap':             ['0 0 24 24', ['polygon',{points:'13 2 3 14 12 14 11 22 21 10 12 10 13 2'}]],
  'timer':           ['0 0 24 24', ['line',{x1:'10',x2:'14',y1:'2',y2:'2'}],['line',{x1:'12',x2:'15',y1:'14',y2:'11'}],['circle',{cx:'12',cy:'14',r:'8'}]],
  'book-open':       ['0 0 24 24', ['path',{d:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'}],['path',{d:'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'}]],
  'target':          ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'10'}],['circle',{cx:'12',cy:'12',r:'6'}],['circle',{cx:'12',cy:'12',r:'2'}]],
  'notebook':        ['0 0 24 24', ['path',{d:'M2 6h4v4H2z'}],['path',{d:'M2 14h4v4H2z'}],['path',{d:'M8 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z'}],['path',{d:'M10 8h6M10 12h6M10 16h4'}]],
  'check-square':    ['0 0 24 24', ['polyline',{points:'9 11 12 14 22 4'}],['path',{d:'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'}]],
  'trending-up':     ['0 0 24 24', ['polyline',{points:'22 7 13.5 15.5 8.5 10.5 2 17'}],['polyline',{points:'16 7 22 7 22 13'}]],
  'percent':         ['0 0 24 24', ['line',{x1:'19',x2:'5',y1:'5',y2:'19'}],['circle',{cx:'6.5',cy:'6.5',r:'2.5'}],['circle',{cx:'17.5',cy:'17.5',r:'2.5'}]],
  'calendar':        ['0 0 24 24', ['path',{d:'M8 2v4M16 2v4'}],['rect',{width:'18',height:'18',x:'3',y:'4',rx:'2'}],['path',{d:'M3 10h18'}]],
  'alarm-clock':     ['0 0 24 24', ['circle',{cx:'12',cy:'13',r:'8'}],['path',{d:'M12 9v4l2 2'}],['path',{d:'M5 3 2 6M22 6l-3-3'}]],
  'trophy':          ['0 0 24 24', ['path',{d:'M6 9H4.5a2.5 2.5 0 0 1 0-5H6'}],['path',{d:'M18 9h1.5a2.5 2.5 0 0 0 0-5H18'}],['path',{d:'M4 22h16'}],['path',{d:'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22'}],['path',{d:'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22'}],['path',{d:'M18 2H6v7a6 6 0 0 0 12 0V2z'}]],
  'cake':            ['0 0 24 24', ['path',{d:'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8'}],['path',{d:'M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1'}],['path',{d:'M2 21h20'}],['path',{d:'M7 8v3'}],['path',{d:'M12 8v3'}],['path',{d:'M17 8v3'}],['path',{d:'M7 4h.01M12 4h.01M17 4h.01'}]],
  'scale':           ['0 0 24 24', ['path',{d:'m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z'}],['path',{d:'m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z'}],['path',{d:'M7 21h10'}],['path',{d:'M12 3v18'}],['path',{d:'M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2'}]],
  'landmark':        ['0 0 24 24', ['line',{x1:'3',x2:'21',y1:'22',y2:'22'}],['line',{x1:'6',x2:'6',y1:'18',y2:'11'}],['line',{x1:'10',x2:'10',y1:'18',y2:'11'}],['line',{x1:'14',x2:'14',y1:'18',y2:'11'}],['line',{x1:'18',x2:'18',y1:'18',y2:'11'}],['polygon',{points:'12 2 20 7 4 7'}]],
  'tag':             ['0 0 24 24', ['path',{d:'M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z'}],['path',{d:'M7 7h.01'}]],
  'arrow-left-right':['0 0 24 24', ['path',{d:'M8 3 4 7l4 4'}],['path',{d:'M4 7h16'}],['path',{d:'m16 21 4-4-4-4'}],['path',{d:'M20 17H4'}]],
  'moon':            ['0 0 24 24', ['path',{d:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'}]],
  'ruler':           ['0 0 24 24', ['path',{d:'M21.3 8.7 8.7 21.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15.3 2.7c1-1 2.5-1 3.4 0l2.6 2.6c1 1 1 2.5 0 3.4Z'}],['path',{d:'m7.5 10.5 2 2'}],['path',{d:'m10.5 7.5 2 2'}],['path',{d:'m13.5 4.5 2 2'}],['path',{d:'m4.5 13.5 2 2'}]],
  'microscope':      ['0 0 24 24', ['path',{d:'M6 18h8'}],['path',{d:'M3 22h18'}],['path',{d:'M14 22a7 7 0 1 0 0-14h-1'}],['path',{d:'M9 14h2'}],['path',{d:'M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z'}],['path',{d:'M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3'}]],
  'braces':          ['0 0 24 24', ['path',{d:'M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1'}],['path',{d:'M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1'}]],
  'lock':            ['0 0 24 24', ['rect',{width:'18',height:'11',x:'3',y:'11',rx:'2'}],['path',{d:'M7 11V7a5 5 0 0 1 10 0v4'}]],
  'link':            ['0 0 24 24', ['path',{d:'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'}],['path',{d:'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'}]],
  'palette':         ['0 0 24 24', ['circle',{cx:'13.5',cy:'6.5',r:'.5'}],['circle',{cx:'17.5',cy:'10.5',r:'.5'}],['circle',{cx:'8.5',cy:'7.5',r:'.5'}],['circle',{cx:'6.5',cy:'12.5',r:'.5'}],['path',{d:'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z'}]],
  'file':            ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['polyline',{points:'14 2 14 8 20 8'}]],
  'search':          ['0 0 24 24', ['circle',{cx:'11',cy:'11',r:'8'}],['path',{d:'m21 21-4.3-4.3'}]],
  'layers':          ['0 0 24 24', ['polygon',{points:'12 2 2 7 12 12 22 7 12 2'}],['polyline',{points:'2 17 12 22 22 17'}],['polyline',{points:'2 12 12 17 22 12'}]],
  'eye':             ['0 0 24 24', ['path',{d:'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z'}],['circle',{cx:'12',cy:'12',r:'3'}]],
  'pencil':          ['0 0 24 24', ['path',{d:'M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z'}]],
  'mail':            ['0 0 24 24', ['rect',{width:'20',height:'16',x:'2',y:'4',rx:'2'}],['path',{d:'m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'}]],
  'terminal':        ['0 0 24 24', ['polyline',{points:'4 17 10 11 4 5'}],['line',{x1:'12',x2:'20',y1:'19',y2:'19'}]],
  'file-badge':      ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['circle',{cx:'12',cy:'13',r:'2'}],['path',{d:'M10 17v1a2 2 0 0 0 4 0v-1'}]],
  'file-search':     ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['polyline',{points:'14 2 14 8 20 8'}],['circle',{cx:'11.5',cy:'14.5',r:'2.5'}],['path',{d:'M13.25 16.25 15 18'}]],
  'shield':          ['0 0 24 24', ['path',{d:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'}]],
  'qr-code':         ['0 0 24 24', ['rect',{width:'5',height:'5',x:'3',y:'3',rx:'1'}],['rect',{width:'5',height:'5',x:'16',y:'3',rx:'1'}],['rect',{width:'5',height:'5',x:'3',y:'16',rx:'1'}],['path',{d:'M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1'}]],
  'dice-5':          ['0 0 24 24', ['rect',{width:'18',height:'18',x:'3',y:'3',rx:'2'}],['path',{d:'M16 8h.01M8 8h.01M12 12h.01M8 16h.01M16 16h.01'}]],
  'user':            ['0 0 24 24', ['circle',{cx:'12',cy:'8',r:'5'}],['path',{d:'M20 21a8 8 0 1 0-16 0'}]],
  'circle-dot':      ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'10'}],['circle',{cx:'12',cy:'12',r:'1'}]],
  'table':           ['0 0 24 24', ['path',{d:'M12 3v18M3 9h18M3 15h18'}],['rect',{width:'18',height:'18',x:'3',y:'3',rx:'2'}]],
  'trash-2':         ['0 0 24 24', ['path',{d:'M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6'}]],
  'files':           ['0 0 24 24', ['path',{d:'M20 7h-3a2 2 0 0 1-2-2V2'}],['path',{d:'M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z'}],['path',{d:'M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8'}]],
  'scissors':        ['0 0 24 24', ['circle',{cx:'6',cy:'6',r:'3'}],['path',{d:'M8.12 8.12 12 12'}],['path',{d:'M20 4 8.12 15.88'}],['circle',{cx:'6',cy:'18',r:'3'}],['path',{d:'M14.8 14.8 20 20'}]],
  'file-output':     ['0 0 24 24', ['path',{d:'M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4'}],['polyline',{points:'14 2 14 8 20 8'}],['path',{d:'M2 15h10'}],['path',{d:'m9 18 3-3-3-3'}]],
  'archive':         ['0 0 24 24', ['rect',{width:'20',height:'5',x:'2',y:'3',rx:'1'}],['path',{d:'M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8'}],['path',{d:'M10 12h4'}]],
  'rotate-cw':       ['0 0 24 24', ['path',{d:'M21 2v6h-6'}],['path',{d:'M21 13a9 9 0 1 1-3-7.7L21 8'}]],
  'stamp':           ['0 0 24 24', ['path',{d:'M5 22h14'}],['path',{d:'M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z'}],['path',{d:'M14 13V8.5a4.5 4.5 0 0 0-4-4.46V2'}],['path',{d:'M10 13V8.5a4.5 4.5 0 0 1 4-4.46'}]],
  'hash':            ['0 0 24 24', ['line',{x1:'4',x2:'20',y1:'9',y2:'9'}],['line',{x1:'4',x2:'20',y1:'15',y2:'15'}],['line',{x1:'10',x2:'8',y1:'3',y2:'21'}],['line',{x1:'16',x2:'14',y1:'3',y2:'21'}]],
  'book-open-check': ['0 0 24 24', ['path',{d:'M8 3H2v15h7a2 2 0 0 1 2 2V7a2 2 0 0 0-2-4z'}],['path',{d:'m16 12 2 2 4-4'}],['path',{d:'M22 6V3h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6v-1'}]],
  'book':            ['0 0 24 24', ['path',{d:'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'}]],
  'minimize-2':      ['0 0 24 24', ['polyline',{points:'5 15 3 21 9 19'}],['polyline',{points:'19 9 21 3 15 5'}],['line',{x1:'3',x2:'9',y1:'21',y2:'15'}],['line',{x1:'21',x2:'15',y1:'3',y2:'9'}]],
  'move':            ['0 0 24 24', ['polyline',{points:'5 9 2 12 5 15'}],['polyline',{points:'9 5 12 2 15 5'}],['polyline',{points:'15 19 12 22 9 19'}],['polyline',{points:'19 9 22 12 19 15'}],['line',{x1:'2',x2:'22',y1:'12',y2:'12'}],['line',{x1:'12',x2:'12',y1:'2',y2:'22'}]],
  'crop':            ['0 0 24 24', ['path',{d:'M6 2v14a2 2 0 0 0 2 2h14'}],['path',{d:'M18 22V8a2 2 0 0 0-2-2H2'}]],
  'refresh-cw':      ['0 0 24 24', ['path',{d:'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'}],['path',{d:'M21 3v5h-5'}],['path',{d:'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16'}],['path',{d:'M8 16H3v5'}]],
  'file-image':      ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['polyline',{points:'14 2 14 8 20 8'}],['circle',{cx:'10',cy:'13',r:'2'}],['path',{d:'m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22'}]],
  'droplets':        ['0 0 24 24', ['path',{d:'M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z'}],['path',{d:'M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97'}]],
  'pipette':         ['0 0 24 24', ['path',{d:'m2 22 1-1h3l9-9'}],['path',{d:'M3 21v-3l9-9'}],['path',{d:'m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8-1 1'}]],
  'clipboard-check': ['0 0 24 24', ['rect',{width:'8',height:'4',x:'8',y:'2',rx:'1'}],['path',{d:'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'}],['path',{d:'m9 14 2 2 4-4'}]],
  'mail-open':       ['0 0 24 24', ['path',{d:'M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z'}],['path',{d:'m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10'}]],
  'mic':             ['0 0 24 24', ['path',{d:'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z'}],['path',{d:'M19 10v2a7 7 0 0 1-14 0v-2'}],['line',{x1:'12',x2:'12',y1:'19',y2:'22'}]],
  'coins':           ['0 0 24 24', ['circle',{cx:'8',cy:'8',r:'6'}],['path',{d:'M18.09 10.37A6 6 0 1 1 10.34 18'}],['path',{d:'M7 6h1v4'}],['path',{d:'m16.71 13.88.7.71-2.82 2.82'}]],
  'file-plus':       ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['polyline',{points:'14 2 14 8 20 8'}],['line',{x1:'12',x2:'12',y1:'18',y2:'12'}],['line',{x1:'9',x2:'15',y1:'15',y2:'15'}]],
  'music':           ['0 0 24 24', ['path',{d:'M9 18V5l12-2v13'}],['circle',{cx:'6',cy:'18',r:'3'}],['circle',{cx:'18',cy:'16',r:'3'}]],
  'video':           ['0 0 24 24', ['path',{d:'m22 8-6 4 6 4V8z'}],['rect',{width:'14',height:'12',x:'2',y:'6',rx:'2'}]],
  'pin':             ['0 0 24 24', ['line',{x1:'12',x2:'12',y1:'17',y2:'22'}],['path',{d:'M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z'}]],
  'image-off':       ['0 0 24 24', ['line',{x1:'2',x2:'22',y1:'2',y2:'22'}],['path',{d:'M10.41 10.41a2 2 0 1 1-2.83-2.83'}],['line',{x1:'13.5',x2:'6',y1:'13.5',y2:'21'}],['line',{x1:'18',x2:'21',y1:'12',y2:'15'}],['path',{d:'M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59'}],['path',{d:'M21 15V5a2 2 0 0 0-2-2H9'}]],
  'wand-2':          ['0 0 24 24', ['path',{d:'m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z'}],['path',{d:'m14 7 3 3'}],['path',{d:'M5 6v4'}],['path',{d:'M19 14v4'}],['path',{d:'M10 2v2'}],['path',{d:'M7 8H3'}],['path',{d:'M21 16h-4'}],['path',{d:'M11 3H9'}]],
  'camera':          ['0 0 24 24', ['path',{d:'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'}],['circle',{cx:'12',cy:'13',r:'3'}]],
  'scan-eye':        ['0 0 24 24', ['path',{d:'M3 7V5a2 2 0 0 1 2-2h2'}],['path',{d:'M17 3h2a2 2 0 0 1 2 2v2'}],['path',{d:'M21 17v2a2 2 0 0 1-2 2h-2'}],['path',{d:'M7 21H5a2 2 0 0 1-2-2v-2'}],['circle',{cx:'12',cy:'12',r:'1'}],['path',{d:'M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0'}]],
  'eraser':          ['0 0 24 24', ['path',{d:'m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21'}],['path',{d:'M22 21H7'}],['path',{d:'m5 11 9 9'}]],
  'languages':       ['0 0 24 24', ['path',{d:'m5 8 6 6'}],['path',{d:'m4 14 6-6 2-3'}],['path',{d:'M2 5h12'}],['path',{d:'M7 2h1'}],['path',{d:'m22 22-5-10-5 10'}],['path',{d:'M14 18h6'}]],
  'layout-grid':     ['0 0 24 24', ['rect',{width:'7',height:'7',x:'3',y:'3',rx:'1'}],['rect',{width:'7',height:'7',x:'14',y:'3',rx:'1'}],['rect',{width:'7',height:'7',x:'14',y:'14',rx:'1'}],['rect',{width:'7',height:'7',x:'3',y:'14',rx:'1'}]],
  'grid':            ['0 0 24 24', ['rect',{width:'7',height:'7',x:'3',y:'3',rx:'1'}],['rect',{width:'7',height:'7',x:'14',y:'3',rx:'1'}],['rect',{width:'7',height:'7',x:'14',y:'14',rx:'1'}],['rect',{width:'7',height:'7',x:'3',y:'14',rx:'1'}]],
  'chevron-left':    ['0 0 24 24', ['path',{d:'m15 18-6-6 6-6'}]],
  'arrow-right':     ['0 0 24 24', ['path',{d:'M5 12h14'}],['path',{d:'m12 5 7 7-7 7'}]],
  'sun':             ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'4'}],['path',{d:'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'}]],
  'moon':            ['0 0 24 24', ['path',{d:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'}]],
  'youtube':         ['0 0 24 24', ['path',{d:'M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17'}],['path',{d:'m10 15 5-3-5-3z'}]],
  'instagram':       ['0 0 24 24', ['rect',{width:'20',height:'20',x:'2',y:'2',rx:'5'}],['path',{d:'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z'}],['line',{x1:'17.5',x2:'17.51',y1:'6.5',y2:'6.5'}]],
  'facebook':        ['0 0 24 24', ['path',{d:'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'}]],
  'twitter':         ['0 0 24 24', ['path',{d:'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z'}]],
  'reddit':          ['0 0 24 24', ['circle',{cx:'12',cy:'12',r:'10'}],['path',{d:'M14.5 7.5c.5 0 .96.19 1.3.5A4.06 4.06 0 0 1 17 7a.5.5 0 0 1 .5.5l-.5 2a3 3 0 0 1 1 2.25c0 2.76-2.69 5-6 5s-6-2.24-6-5c0-.9.35-1.74.94-2.47L7 7.5'}],['circle',{cx:'9',cy:'13',r:'.8'}],['circle',{cx:'15',cy:'13',r:'.8'}],['path',{d:'M10 16.5s.5.5 2 .5 2-.5 2-.5'}]],
  'linkedin':        ['0 0 24 24', ['path',{d:'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z'}],['rect',{width:'4',height:'12',x:'2',y:'9'}],['circle',{cx:'4',cy:'4',r:'2'}]],
  'bee':             ['0 0 24 24', ['path',{d:'M12 2a5 5 0 1 0 5 5'}],['path',{d:'M9 10a5 5 0 0 0 8 4'}],['path',{d:'M3 14h3a5 5 0 0 0 9.9 1H19'}],['path',{d:'M6 6l2 4'}],['path',{d:'M18 6l-2 4'}]],
  'file-translate':  ['0 0 24 24', ['path',{d:'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'}],['path',{d:'M9 13h3'}],['path',{d:'M9 17h6'}],['path',{d:'M14 2v6h6'}]],
};

function Icon({ name, size = 18, color = 'currentColor', strokeWidth = 1.8, style: xStyle }) {
  const def = SVG_ICONS[name] || SVG_ICONS['wrench'];
  const [viewBox, ...shapes] = def;

  const renderShape = (shape, idx) => {
    const [tag, attrs] = shape;
    return React.createElement('svg' === tag ? 'svg' : tag, { key: idx, ...attrs });
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'inline-block', flexShrink: 0, verticalAlign: 'middle', ...( xStyle || {}) }}
    >
      {shapes.map((shape, idx) => renderShape(shape, idx))}
    </svg>
  );
}

// Fallback simple icons using just the emoji when Lucide isn't available
const CAT_ICONS = {
  writing: 'pen-line', typing: 'keyboard', student: 'graduation-cap',
  calculators: 'calculator', dev: 'code-2', ai: 'bot', utility: 'wrench',
  data: 'bar-chart-2', document: 'file-text', image: 'image', career: 'briefcase',
  downloader: 'download', 'ai-image': 'sparkles', translation: 'globe',
};
const TOOL_ICON_MAP = {
  'word-counter':'type','character-counter':'text-cursor','reading-time':'clock',
  'case-converter':'text','text-compare':'diff','text-summarizer':'file-text',
  'paraphrasing-tool':'repeat','keyword-density':'bar-chart-2',
  'typing-test':'zap','pomodoro':'timer','study-timer':'book-open',
  'custom-typing':'target','note-taker':'notebook','todo-list':'check-square',
  'gpa-calculator':'trending-up','grade-calculator':'target','percentage-calc':'percent',
  'attendance-calc':'calendar','exam-countdown':'alarm-clock','cgpa-calculator':'trophy',
  'age-calculator':'cake','bmi-calculator':'scale','loan-emi':'landmark',
  'discount-calc':'tag','currency-converter':'arrow-left-right','zakat-calculator':'moon',
  'unit-converter':'ruler','scientific-calc':'microscope',
  'json-formatter':'braces','json-validator':'clipboard-check','html-formatter':'code-2',
  'css-minifier':'minimize-2','js-minifier':'terminal','sql-formatter':'table','html-previewer':'eye',
  'base64':'lock','url-encoder':'link',
  'color-picker':'palette','lorem-ipsum':'file','regex-tester':'search',
  'gradient-gen':'layers','markdown-preview':'pencil',
  'ai-essay':'pencil','ai-email':'mail','ai-code':'terminal',
  'ai-resume':'file-badge','ai-summarizer':'file-search',
  'password-gen':'lock','password-strength':'shield','qr-generator':'qr-code',
  'random-number':'dice-5','random-name':'user','decision-wheel':'circle-dot',
  'csv-viewer':'table','json-to-csv':'arrow-right-left','csv-to-json':'arrow-right-left',
  'duplicate-remover':'trash-2','word-frequency':'trending-up',
  'pdf-merge':'files','pdf-split':'scissors','pdf-to-text':'file-text',
  'word-to-pdf':'file-output','pdf-compress':'archive','pdf-rotate':'rotate-cw',
  'pdf-watermark':'stamp','pdf-page-numbers':'hash','pdf-viewer':'book-open-check',
  'docx-viewer':'book',
  'image-compressor':'minimize-2','image-resize':'move','image-crop':'crop',
  'image-convert':'refresh-cw','image-to-pdf':'file-image','image-rotate':'rotate-cw',
  'watermark-adder':'droplets','color-extractor':'pipette',
  'resume-checker':'clipboard-check','cover-letter':'mail-open',
  'linkedin-summary':'linkedin','interview-prep':'mic','salary-estimator':'coins',
  'job-description':'file-plus',
  'youtube-downloader':'youtube','youtube-mp3':'music','youtube-thumbnail':'image',
  'instagram-downloader':'instagram','facebook-downloader':'facebook',
  'tiktok-downloader':'video','twitter-downloader':'twitter',
  'pinterest-downloader':'pin','reddit-downloader':'reddit',
  'background-remover':'image-off','image-enhancer':'wand-2',
  'photo-restoration':'camera','unblur-image':'scan-eye','watermark-remover':'eraser',
  'text-translator':'languages','doc-translator':'file-translate','website-translator':'globe',
};

// Renders a Lucide SVG icon OR falls back gracefully
function ToolIcon({ toolId, catId, size = 20, color = 'currentColor' }) {
  const iconName = TOOL_ICON_MAP[toolId] || CAT_ICONS[catId] || 'wrench';
  return <Icon name={iconName} size={size} color={color} />;
}
function CatIcon({ catId, size = 20, color = 'currentColor' }) {
  return <Icon name={CAT_ICONS[catId] || 'grid'} size={size} color={color} />;
}

