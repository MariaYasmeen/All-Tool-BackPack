// ============================================================
// DATA
// ============================================================
const CATEGORIES = [
  {
    id: 'writing', name: '✍️ Writing & Text', shortName: 'Writing',
    color: '#6366f1', bg: '#eef0ff', icon: '✍️',
    tools: [
      { id: 'word-counter', name: 'Word Counter', desc: 'Count words, sentences, paragraphs instantly', icon: '🔢' },
      { id: 'character-counter', name: 'Character Counter', desc: 'Track characters with/without spaces', icon: '🔡' },
      { id: 'reading-time', name: 'Reading Time', desc: 'Estimate reading & speaking time', icon: '⏱️' },
      { id: 'case-converter', name: 'Case Converter', desc: 'UPPER, lower, Title, camelCase and more', icon: '🔤' },
      { id: 'text-compare', name: 'Text Compare', desc: 'Diff two texts side by side', icon: '🔍' },
      { id: 'text-summarizer', name: 'Text Summarizer', desc: 'AI-powered text summarization', icon: '📝' },
      { id: 'paraphrasing-tool', name: 'Paraphrasing Tool', desc: 'Rewrite text in a new way', icon: '🔄' },
      { id: 'keyword-density', name: 'Keyword Density', desc: 'Analyze keyword frequency in text', icon: '📊' },
    ]
  },
  {
    id: 'typing', name: '⌨️ Typing & Productivity', shortName: 'Typing',
    color: '#f59e0b', bg: '#fff8ed', icon: '⌨️',
    tools: [
      { id: 'typing-test', name: 'Typing Speed Test', desc: 'Measure your WPM and accuracy', icon: '⚡' },
      { id: 'pomodoro', name: 'Pomodoro Timer', desc: 'Focus sessions with break reminders', icon: '🍅' },
      { id: 'study-timer', name: 'Study Timer', desc: 'Track your study sessions and stats', icon: '📚' },
      { id: 'custom-typing', name: 'Custom Typing Test', desc: 'Type your own text for practice', icon: '🎯' },
      { id: 'note-taker', name: 'Note Taker', desc: 'Save, manage and edit your notes', icon: '📓' },
      { id: 'todo-list', name: 'To-Do List', desc: 'Create, check off and manage tasks', icon: '✅' },
    ]
  },
  {
    id: 'student', name: '🎓 Student Academic', shortName: 'Student',
    color: '#10b981', bg: '#ecfdf5', icon: '🎓',
    tools: [
      { id: 'gpa-calculator', name: 'GPA Calculator', desc: 'Calculate semester and cumulative GPA', icon: '📈' },
      { id: 'grade-calculator', name: 'Grade Calculator', desc: 'Figure out the grade you need', icon: '🎯' },
      { id: 'percentage-calc', name: 'Percentage Calculator', desc: 'Marks to percentage conversion', icon: '💯' },
      { id: 'attendance-calc', name: 'Attendance Calculator', desc: 'Check minimum attendance needed', icon: '📅' },
      { id: 'exam-countdown', name: 'Exam Countdown', desc: 'Days remaining until your exam', icon: '⏰' },
      { id: 'cgpa-calculator', name: 'CGPA Calculator', desc: 'Cumulative GPA across semesters', icon: '🏆' },
    ]
  },
  {
    id: 'calculators', name: '🧮 Calculators', shortName: 'Calculators',
    color: '#3b82f6', bg: '#eff6ff', icon: '🧮',
    tools: [
      { id: 'age-calculator', name: 'Age Calculator', desc: 'Calculate exact age from birthdate', icon: '🎂' },
      { id: 'bmi-calculator', name: 'BMI Calculator', desc: 'Body Mass Index with health range', icon: '⚖️' },
      { id: 'loan-emi', name: 'Loan EMI Calculator', desc: 'Monthly payment and interest breakdown', icon: '🏦' },
      { id: 'discount-calc', name: 'Discount Calculator', desc: 'Final price after discount', icon: '🏷️' },
      { id: 'currency-converter', name: 'Currency Converter', desc: 'Live exchange rates (USD, EUR, PKR…)', icon: '💱' },
      { id: 'zakat-calculator', name: 'Zakat Calculator', desc: 'Calculate annual Zakat due', icon: '🌙' },
      { id: 'unit-converter', name: 'Unit Converter', desc: 'Length, weight, temperature and more', icon: '📏' },
      { id: 'scientific-calc', name: 'Scientific Calculator', desc: 'Full scientific functions calculator', icon: '🔬' },
    ]
  },
  {
    id: 'dev', name: '🧑‍💻 Developer Tools', shortName: 'Developer',
    color: '#8b5cf6', bg: '#f5f3ff', icon: '🧑‍💻',
    tools: [
      { id: 'json-formatter', name: 'JSON Formatter', desc: 'Format and validate JSON data', icon: '📋' },
      { id: 'json-validator', name: 'JSON Validator', desc: 'Check JSON syntax and pinpoint errors', icon: '✅' },
      { id: 'html-formatter', name: 'HTML Formatter', desc: 'Beautify HTML code with clean indentation', icon: '🧾' },
      { id: 'css-minifier', name: 'CSS Minifier', desc: 'Strip comments and whitespace from CSS', icon: '🗜️' },
      { id: 'js-minifier', name: 'JavaScript Minifier', desc: 'Safely remove comments and whitespace from JS', icon: '⚡' },
      { id: 'base64', name: 'Base64 Encoder/Decoder', desc: 'Encode or decode Base64 strings', icon: '🔐' },
      { id: 'url-encoder', name: 'URL Encoder/Decoder', desc: 'Encode/decode URL components', icon: '🔗' },
      { id: 'sql-formatter', name: 'SQL Formatter', desc: 'Beautify SQL queries with indentation', icon: '🗃️' },
      { id: 'color-picker', name: 'Color Code Converter', desc: 'Convert colors between HEX, RGB and HSL', icon: '🎨' },
      { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', desc: 'Generate placeholder paragraphs', icon: '📄' },
      { id: 'regex-tester', name: 'Regex Tester', desc: 'Test regular expressions live', icon: '🔍' },
      { id: 'gradient-gen', name: 'CSS Gradient Generator', desc: 'Build multi-stop CSS gradients with presets, import from image, and copy CSS/Sass output', icon: '🌈' },
      { id: 'markdown-preview', name: 'Markdown Editor', desc: 'Write Markdown with a live preview', icon: '📝' },
      { id: 'html-previewer', name: 'HTML Previewer', desc: 'Write HTML and see a live sandboxed preview', icon: '👁️' },
    ]
  },
  {
    id: 'ai', name: '🤖 AI Tools', shortName: 'AI',
    color: '#06b6d4', bg: '#ecfeff', icon: '🤖',
    tools: [
      { id: 'ai-essay', name: 'AI Essay Generator', desc: 'Generate essays on any topic', icon: '✏️' },
      { id: 'ai-email', name: 'AI Email Writer', desc: 'Write professional emails in seconds', icon: '📧' },
      { id: 'ai-code', name: 'AI Code Generator', desc: 'Generate code from description', icon: '💻' },
      { id: 'ai-resume', name: 'AI Resume Writer', desc: 'Build a standout resume with AI', icon: '📄' },
      { id: 'ai-summarizer', name: 'AI Notes Summarizer', desc: 'Summarize notes and documents', icon: '📝' },
    ]
  },
  {
    id: 'utility', name: '🌍 Utility Tools', shortName: 'Utility',
    color: '#84cc16', bg: '#f7fee7', icon: '🌍',
    tools: [
      { id: 'password-gen', name: 'Password Generator', desc: 'Strong secure password generator', icon: '🔒' },
      { id: 'password-strength', name: 'Password Strength', desc: 'Check how strong your password is', icon: '🛡️' },
      { id: 'qr-generator', name: 'QR Code Generator', desc: 'Create QR codes for any text/URL', icon: '📱' },
      { id: 'random-number', name: 'Random Number Generator', desc: 'Generate random numbers in range', icon: '🎲' },
      { id: 'random-name', name: 'Random Name Generator', desc: 'Generate random names for projects', icon: '👤' },
      { id: 'decision-wheel', name: 'Decision Maker', desc: 'Spin the wheel to decide anything', icon: '🎡' },
    ]
  },
  {
    id: 'data', name: '📊 Data & Analysis', shortName: 'Data',
    color: '#ec4899', bg: '#fdf2f8', icon: '📊',
    tools: [
      { id: 'csv-viewer', name: 'CSV Viewer', desc: 'View and inspect CSV files online', icon: '📊' },
      { id: 'json-to-csv', name: 'JSON to CSV', desc: 'Convert JSON arrays to CSV format', icon: '🔄' },
      { id: 'csv-to-json', name: 'CSV to JSON', desc: 'Convert CSV tables to JSON arrays', icon: '🔄' },
      { id: 'duplicate-remover', name: 'Duplicate Remover', desc: 'Remove duplicate lines from text', icon: '🧹' },
      { id: 'word-frequency', name: 'Word Frequency', desc: 'Analyze most common words in text', icon: '📈' },
    ]
  },
  {
    id: 'document', name: '📄 Document Tools', shortName: 'Documents',
    color: '#dc2626', bg: '#fff1f2', icon: '📄',
    tools: [
      { id: 'pdf-merge', name: 'PDF Merge', desc: 'Combine multiple PDFs into one file', icon: '📎' },
      { id: 'pdf-split', name: 'PDF Split', desc: 'Split a PDF into separate pages', icon: '✂️' },
      { id: 'pdf-to-text', name: 'PDF to Text', desc: 'Extract plain text from PDF files', icon: '📝' },
      { id: 'word-to-pdf', name: 'Word → PDF', desc: 'Convert DOCX files to PDF format', icon: '📑' },
      { id: 'pdf-compress', name: 'PDF Compressor', desc: 'Reduce PDF file size quickly', icon: '🗜️' },
      { id: 'pdf-rotate', name: 'Rotate PDF', desc: 'Rotate PDF pages to any angle', icon: '🔄' },
      { id: 'pdf-watermark', name: 'Add Watermark', desc: 'Stamp watermark text onto your PDF', icon: '🔏' },
      { id: 'pdf-page-numbers', name: 'Add Page Numbers', desc: 'Insert page numbers into PDF', icon: '🔢' },
      { id: 'pdf-viewer', name: 'PDF Viewer', desc: 'View and read PDF files online', icon: '👁️' },
      { id: 'docx-viewer', name: 'DOCX Viewer', desc: 'Open and preview Word documents', icon: '📖' },
    ]
  },
  {
    id: 'image', name: '🖼️ Image Tools', shortName: 'Images',
    color: '#7c3aed', bg: '#f5f3ff', icon: '🖼️',
    tools: [
      { id: 'image-compressor', name: 'Image Compressor', desc: 'Compress JPG/PNG without quality loss', icon: '🗜️' },
      { id: 'image-resize', name: 'Image Resizer', desc: 'Resize images to any dimension', icon: '📐' },
      { id: 'image-crop', name: 'Image Cropper', desc: 'Crop images to custom dimensions', icon: '✂️' },
      { id: 'image-convert', name: 'Image Converter', desc: 'Convert between JPG, PNG, WEBP formats', icon: '🔄' },
      { id: 'image-to-pdf', name: 'Image to PDF', desc: 'Convert images into a PDF document', icon: '📄' },
      { id: 'image-rotate', name: 'Rotate & Flip', desc: 'Rotate or flip images in any direction', icon: '🔃' },
      { id: 'watermark-adder', name: 'Watermark Adder', desc: 'Add text watermark to your images', icon: '💧' },
      { id: 'color-extractor', name: 'Color Extractor', desc: 'Extract dominant colors from any image', icon: '🎨' },
    ]
  },
  {
    id: 'career', name: '💼 Career & HR Tools', shortName: 'Career',
    color: '#f97316', bg: '#fff7ed', icon: '💼',
    tools: [
      { id: 'resume-checker', name: 'Resume Checker', desc: 'AI review of your resume with tips', icon: '📋' },
      { id: 'cover-letter', name: 'Cover Letter Writer', desc: 'Generate a professional cover letter', icon: '✉️' },
      { id: 'linkedin-summary', name: 'LinkedIn Summary', desc: 'Write a compelling LinkedIn bio', icon: '💼' },
      { id: 'interview-prep', name: 'Interview Prep', desc: 'Practice answers to common questions', icon: '🎤' },
      { id: 'salary-estimator', name: 'Salary Estimator', desc: 'Estimate salary range for any role', icon: '💰' },
      { id: 'job-description', name: 'Job Description Writer', desc: 'Create JDs for any position', icon: '📝' },
    ]
  },
  {
    id: 'downloader', name: '⬇️ Video Downloaders', shortName: 'Downloaders',
    color: '#e11d48', bg: '#fff1f2', icon: '⬇️',
    tools: [
      { id: 'youtube-downloader', name: 'YouTube Video Downloader', desc: 'Download YouTube videos & Shorts in HD', icon: '▶️' },
      { id: 'youtube-mp3', name: 'YouTube to MP3 Converter', desc: 'Convert YouTube videos to MP3 audio', icon: '🎵' },
      { id: 'youtube-thumbnail', name: 'YouTube Thumbnail Downloader', desc: 'Download YouTube thumbnails in HD', icon: '🖼️' },
      { id: 'instagram-downloader', name: 'Instagram Video Downloader', desc: 'Download Instagram Reels, Videos & Stories', icon: '📸' },
      { id: 'facebook-downloader', name: 'Facebook Video Downloader', desc: 'Download Facebook videos in best quality', icon: '👥' },
      { id: 'tiktok-downloader', name: 'TikTok Video Downloader', desc: 'Download TikTok videos without watermark', icon: '🎬' },
      { id: 'twitter-downloader', name: 'Twitter / X Video Downloader', desc: 'Save any video from Twitter / X', icon: '🐦' },
      { id: 'pinterest-downloader', name: 'Pinterest Video Downloader', desc: 'Download high-quality Pinterest videos', icon: '📌' },
      { id: 'reddit-downloader', name: 'Reddit Video Downloader', desc: 'Download Reddit videos with audio', icon: '🤖' },
    ]
  },
  {
    id: 'ai-image', name: '🤖 AI Image Tools', shortName: 'AI Image',
    color: '#7c3aed', bg: '#f5f3ff', icon: '🤖',
    tools: [
      { id: 'background-remover', name: 'Background Remover', desc: 'Automatically make backgrounds transparent with AI', icon: '✂️' },
      { id: 'image-enhancer', name: 'AI Image Enhancer', desc: 'Improve image quality and resolution with AI', icon: '✨' },
      { id: 'photo-restoration', name: 'Photo Restoration', desc: 'Restore and repair old damaged photos', icon: '🖼️' },
      { id: 'unblur-image', name: 'Unblur Image Tool', desc: 'Remove blur from any photo instantly', icon: '🔍' },
      { id: 'watermark-remover', name: 'Watermark Remover', desc: 'Remove watermarks from images online', icon: '🧹' },
    ]
  },
  {
    id: 'translation', name: '🌐 Translation Tools', shortName: 'Translation',
    color: '#0891b2', bg: '#ecfeff', icon: '🌐',
    tools: [
      { id: 'text-translator', name: 'Text Translator', desc: 'Translate text into 100+ languages instantly', icon: '📝' },
      { id: 'doc-translator', name: 'Document Translator', desc: 'Translate PDFs, DOCX, and PPTX keeping layout intact', icon: '📄' },
      { id: 'website-translator', name: 'Website Translator', desc: 'Translate any webpage URL instantly', icon: '🌍' },
    ]
  },
];

const ALL_TOOLS = CATEGORIES.flatMap(cat =>
  cat.tools.map(t => ({ ...t, catId: cat.id, catName: cat.shortName, catColor: cat.color, catBg: cat.bg }))
);

