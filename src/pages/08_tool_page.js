// ============================================================
// TOOL PAGE WRAPPER
// ============================================================
// ============================================================
// BLOG DATA PER TOOL
// ============================================================
const TOOL_BLOGS = {
  'word-counter': { title: 'How to Use a Free Word Counter Online (No Login Needed)', intro: 'Whether you\'re writing a college essay with a 500-word limit, a blog post targeting 1,500 words, or a tweet capped at 280 characters — an instant word counter saves you time and frustration. Our tool counts words, characters, sentences, paragraphs, and estimates your reading time in real time.', tips: ['Set a word-count goal before you start writing — it keeps you focused','Use sentence count to ensure paragraph variety and readability','Monitor reading time for web articles: 7 minutes = ~1,400 words, which is the sweet spot for engagement','Check character count before pasting into Twitter (280), LinkedIn (700 for posts), or Meta ads (125)'], faq: [['What is a good word count for a blog post?','1,200–2,500 words performs best for SEO. Long-form posts (2,500+) rank higher for competitive keywords.'],['How many words per minute does an average person read?','Most adults read at 200–250 words per minute. Skilled readers reach 300–400 WPM.'],['Does word count include numbers?','Yes — each number counts as one word (e.g. "42" = 1 word).'],['Is there a character limit on Instagram captions?','Yes — 2,200 characters. The first 125 are shown before the "more" cutoff, so front-load the key message.']] },
  'image-compressor': { title: 'How to Compress Images Without Losing Quality (Free Online Tool)', intro: 'Page speed is a Google ranking factor. Large images are the #1 cause of slow websites. Our browser-based image compressor reduces file size by up to 80% using smart lossy/lossless compression — without uploading to any server. Works on JPG, PNG, and WEBP.', tips: ['Always compress before uploading to WordPress, Shopify, or any CMS','Target under 200KB for hero images; under 100KB for thumbnails and icons','Use WEBP format — it\'s 25–34% smaller than JPG at the same quality','Compare the before/after side-by-side to find the right quality/size balance'], faq: [['Does compression reduce image quality?','Lossy compression reduces file size at a slight quality cost — usually invisible to the human eye at 70–85% quality.'],['What formats are supported?','JPG, PNG, and WEBP. WEBP gives the best compression-to-quality ratio.'],['Is my image uploaded to your server?','No — all compression happens in your browser using the Canvas API. Your images never leave your device.'],['How much can I compress an image?','Typical JPEG compression achieves 40–80% file size reduction without visible quality loss.']] },
  'image-resize': { title: 'How to Resize Images Online Free — Exact Pixel Dimensions', intro: 'Every social platform has different image size requirements. Getting them wrong means cropped thumbnails, blurry previews, or rejected uploads. Our browser-based image resizer lets you set exact pixel dimensions while optionally preserving the aspect ratio.', tips: ['Instagram post: 1080×1080px (square) or 1080×1350px (portrait)','YouTube thumbnail: 1280×720px (16:9 ratio)','LinkedIn profile photo: 400×400px minimum','Facebook cover: 851×315px desktop, 640×360 mobile','Blog featured image: 1200×630px works for most themes and social sharing'], faq: [['Will resizing increase file size?','Upscaling (making larger) can increase size and reduce sharpness. Downscaling always reduces size.'],['Does resizing affect aspect ratio?','By default our tool locks the aspect ratio. Uncheck to resize freely.'],['What is the maximum image size I can resize?','Very large images (50MB+) may be slow depending on your device. For files under 20MB, resizing is instant.']] },
  'pdf-merge': { title: 'How to Merge PDF Files Online Free — No Software Needed', intro: 'Need to combine multiple PDF files into one? Whether you\'re submitting a multi-chapter thesis, combining invoices, or merging scanned documents — our browser-based PDF merge tool does it instantly. No Adobe Acrobat needed, no file uploads to servers.', tips: ['Arrange your files in the correct order before clicking merge','Name your files with numbered prefixes (01_, 02_) so they sort correctly before uploading','Great for combining bank statements, contracts, or research papers into one submission','Check the final page count after merging to confirm all pages were included'], faq: [['Is my PDF file safe?','Yes — all processing happens in your browser. Files are never uploaded to our servers.'],['How many PDFs can I merge at once?','You can merge up to 20 PDF files in one operation.'],['Does merging reduce PDF quality?','No — the text, images, and formatting from each file are preserved exactly.'],['Can I merge password-protected PDFs?','Password-protected PDFs need to be unlocked first using our PDF Unlock tool.']] },
  'resume-checker': { title: 'How to Make Your Resume Pass ATS Filters in 2025', intro: 'Over 90% of Fortune 500 companies use ATS (Applicant Tracking Systems) to filter resumes before a human sees them. An ATS-unfriendly resume — even a brilliant one — gets rejected automatically. Our AI resume checker analyzes your resume for ATS compatibility, keyword gaps, and formatting issues.', tips: ['Mirror the exact keywords from the job description — ATS does keyword matching','Avoid tables, columns, headers/footers, and images — ATS can\'t parse them','Use standard section names: "Work Experience" not "My Journey"','Quantify results: "Reduced load time by 40%" beats "Improved performance"','Save as .docx for ATS; PDF for human readers'], faq: [['What is ATS?','Applicant Tracking System — software 98% of Fortune 500 companies use to filter resumes before human review.'],['Should I have different resumes for different jobs?','Yes — tailor each resume to the specific job description. Target 60–80% keyword match.'],['How long should a resume be?','1 page for under 5 years experience; 2 pages maximum for senior roles.']] },
  'cover-letter': { title: 'How to Write a Cover Letter That Gets You the Interview', intro: 'The average hiring manager spends 7 seconds on a resume. A strong cover letter buys you more time — it shows personality, motivation, and why you\'re the right fit for this specific role, not just any role.', tips: ['Open with the specific role and a strong hook — not "I am applying for..."','Reference something specific about the company to show genuine interest','Map your top 2-3 achievements directly to the job requirements','Close with a clear call-to-action: "I\'d love to discuss how I can contribute"','Keep it under 300 words — shorter is better'], faq: [['Should every job application have a cover letter?','Yes, when the job posting allows it — it shows extra effort that most applicants skip.'],['Should I use the same cover letter for every job?','Never. Customize the company name, role, and key qualifications for every application.'],['What\'s the best cover letter format?','3 short paragraphs: hook + relevant experience → company connection → call to action.']] },
  'typing-test': { title: 'How to Improve Typing Speed from 40 to 80 WPM (Free Practice)', intro: 'The average typist types 40 WPM. Developers, writers, and power users typically aim for 80–100 WPM. Doubling your typing speed can save hours every week. Our free typing speed test measures your WPM and accuracy against real-world text.', tips: ['Practice in 10-15 minute sessions daily — consistency beats marathon sessions','Focus on accuracy first. Speed follows naturally as muscle memory develops','Learn touch typing: all 10 fingers, never look at the keyboard','Use your weakest fingers more: pinky and ring fingers are usually the bottleneck','Aim for 98%+ accuracy before chasing higher WPM numbers'], faq: [['What is the average typing speed?','40–55 WPM for most adults. Professionals average 65–75 WPM. Competitive typists exceed 120 WPM.'],['How long does it take to improve typing speed?','With 15 minutes of daily practice, most people see 10–20 WPM improvement within 3–4 weeks.'],['Does keyboard type affect typing speed?','Yes — mechanical keyboards with tactile switches (Cherry MX Brown, Blue) are generally preferred by fast typists.']] },
  'json-formatter': { title: 'How to Format, Validate and Debug JSON Online (Free Tool)', intro: 'Raw JSON from APIs is hard to read. A single missing comma or bracket can break an entire application. Our JSON formatter beautifies your data instantly, validates syntax, and catches errors — essential for any developer\'s workflow.', tips: ['Always validate API responses before parsing them in production code','Use minified JSON in production (smaller payload = faster API response)','JSON keys must be double-quoted strings — single quotes are invalid JSON','Use 2-space indentation for readability in code reviews and documentation'], faq: [['What is JSON?','JavaScript Object Notation — a lightweight, human-readable data format used for APIs, configs, and databases.'],['What\'s the difference between JSON format and minify?','Formatted JSON adds whitespace and indentation for readability. Minified JSON removes all whitespace to reduce file size.'],['Can I validate large JSON files?','Our tool handles JSON up to several MB. For files over 10MB, a desktop tool may be faster.']] },
  'password-gen': { title: 'How to Create Strong Secure Passwords That Can\'t Be Cracked', intro: 'A 6-character password can be cracked in under 1 second. A 16-character random password with mixed characters would take billions of years. Our cryptographically secure password generator uses your browser\'s built-in random number generator — never our servers.', tips: ['Use at least 16 characters — length is the single most important factor','Mix uppercase, lowercase, numbers, and symbols for maximum entropy','Never reuse passwords across sites — use a password manager (Bitwarden, 1Password)','Enable 2FA (two-factor authentication) everywhere possible, regardless of password strength'], faq: [['What makes a password secure?','Length (16+ characters), randomness, character variety, and uniqueness per site.'],['Is this generator truly random?','Yes — it uses window.crypto.getRandomValues(), the browser\'s cryptographically secure random number generator.'],['Should I change my passwords regularly?','Change passwords when you suspect a breach. Otherwise, strong unique passwords don\'t need regular rotation.']] },
  'gpa-calculator': { title: 'How to Calculate Your GPA Step by Step (Online Calculator)', intro: 'Your GPA determines scholarship eligibility, graduate school admission, and your first job offer. Understanding exactly how it\'s calculated — and how to improve it — is critical. Our calculator supports all common grading scales.', tips: ['Weight credit hours correctly: a 4-credit course affects GPA twice as much as a 2-credit course','An A+ and A are both 4.0 on most scales — an A- drops to 3.7, which is significant','Target 3.5+ GPA for competitive graduate programs (MBA, law, medicine)','Calculate your GPA each semester to forecast your cumulative trajectory'], faq: [['What GPA do employers typically want?','Most employers require a 3.0+ GPA. Competitive roles (consulting, finance) often expect 3.5+.'],['Does freshman year GPA affect final CGPA?','Yes — early low grades are very hard to recover from. A strong start is critical.'],['What is the difference between GPA and CGPA?','GPA is semester-specific; CGPA (Cumulative GPA) is your running average across all completed semesters.']] },
  'color-picker': { title: 'Free Online Color Picker — Get HEX, RGB, HSL Values Instantly', intro: 'Designers, developers, and digital creators need precise color values across different formats. HEX for CSS, RGB for design software, HSL for color theory. Our color picker converts any color to all three formats instantly with a click-to-copy button.', tips: ['Use the 60-30-10 design rule: 60% dominant color, 30% secondary, 10% accent','HEX is standard for web CSS; RGB is used in digital screens and video; HSL for design theory work','Check contrast ratios for accessibility — WCAG AA requires 4.5:1 for body text','Adobe Color, Coolors, or Paletton can help you build full palettes from a single HEX value'], faq: [['What is the difference between HEX and RGB?','HEX (#6366f1) is a base-16 shorthand used in CSS. RGB (99,102,241) uses decimal values 0-255 per channel.'],['What colors convert best for call-to-action buttons?','Orange and green CTAs have the highest conversion rates. Red creates urgency. Blue builds trust.']] },
  'note-taker': { title: 'Free Online Note Taker — Save Notes Without Any Account', intro: 'Our free online note taker lets you write, save, and organize notes directly in your browser. No account needed, no cloud sync required. Notes are stored locally in your browser and persist between visits. Perfect for quick thoughts, study notes, or meeting notes.', tips: ['Use descriptive titles to find notes quickly later','Create separate notes for each subject or project','Copy note content to share it via email or chat','Notes persist in your browser — clearing browser data will erase them, so copy important content to a safe place'], faq: [['Are my notes private?','Yes — notes are stored only in your browser\'s localStorage. No one else can see them, not even us.'],['Will notes disappear if I close the browser?','No — notes persist between browser sessions. They\'re deleted only if you manually delete them or clear your browser data.'],['Can I sync notes across devices?','Not currently — notes are local to the browser and device you\'re using.']] },
  'todo-list': { title: 'Free To-Do List Maker — Create and Manage Tasks Online', intro: 'A well-organized to-do list is the foundation of productivity. Our browser-based task manager lets you add, check off, filter, and clear tasks instantly. No login, no app download — just open and start organizing your day.', tips: ['Break large tasks into smaller, actionable steps that take 15-30 minutes','Prioritize by impact: tackle the highest-value task first thing in the morning','Use the "Active" filter to focus on what\'s left without the distraction of completed items','Review and clear your done list at the end of each day for a clean start tomorrow'], faq: [['Are my tasks saved automatically?','Yes — tasks are saved instantly to your browser\'s localStorage as you add or check them off.'],['Can I share my to-do list with others?','Not currently — the list is personal to your browser. For team task management, consider tools like Trello or Notion.'],['What happens if I close the tab?','Your tasks are preserved. They\'ll still be there when you reopen the browser.']] },
  'bmi-calculator': { title: 'BMI Calculator — What Does Your BMI Actually Mean?', intro: 'BMI (Body Mass Index) is a quick screening tool that uses height and weight to estimate whether you\'re in a healthy weight range. While not a perfect health measure, it\'s used worldwide by doctors and health organizations as a starting reference point.', tips: ['BMI under 18.5 = underweight; 18.5–24.9 = normal; 25–29.9 = overweight; 30+ = obese','BMI doesn\'t account for muscle mass — athletes often have high BMI despite being very healthy','Waist circumference is a better predictor of metabolic risk: men >40 inches, women >35 inches is high risk','Always consult a doctor for a full health assessment — BMI is just one data point'], faq: [['Is BMI an accurate health measure?','BMI is a population-level screening tool, not a complete health assessment. It doesn\'t measure body fat percentage, muscle mass, or distribution.'],['What BMI is considered healthy?','18.5 to 24.9 is the "normal" range for adults.'],['Does BMI apply to children?','Children\'s BMI is age and gender-specific. Use a pediatric BMI calculator for children under 18.']] },
};


function ToolBlog({ toolId, catColor }) {
  const blog = TOOL_BLOGS[toolId];
  if (!blog) return null;
  const [open, setOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <div style={{ maxWidth: 860, margin: '32px auto 0', padding: '0 32px' }}>
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        <div
          onClick={() => setOpen(o => !o)}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 28px', cursor: 'pointer', borderBottom: open ? '1px solid var(--border)' : 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20 }}>📖</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{blog.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Guide · Tips · FAQ</div>
            </div>
          </div>
          <span style={{ fontSize: 18, color: 'var(--text-muted)', transition: 'transform 0.25s', transform: open ? 'rotate(180deg)' : 'none' }}>▾</span>
        </div>
        {open && (
          <div style={{ padding: '24px 28px', animation: 'fadeUp 0.3s ease' }}>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: 24 }}>{blog.intro}</p>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: 'var(--text)' }}>💡 Pro Tips</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {blog.tips.map((tip, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--text-muted)' }}>
                    <span style={{ color: catColor, fontWeight: 700, flexShrink: 0 }}>→</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: 'var(--text)' }}>❓ Frequently Asked Questions</div>
              {blog.faq.map(([q, a], i) => (
                <div key={i} style={{ borderBottom: i < blog.faq.length - 1 ? '1px solid var(--border)' : 'none', marginBottom: 12, paddingBottom: 12 }}>
                  <div
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontWeight: 600, fontSize: 13, color: 'var(--text)', marginBottom: openFaq === i ? 8 : 0 }}
                  >
                    {q}
                    <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{openFaq === i ? '−' : '+'}</span>
                  </div>
                  {openFaq === i && <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ToolPage({ toolId, navigate }) {
  const tool = getToolById(toolId);
  if (!tool) return <NotFound navigate={navigate} />;
  const cat = getCatById(tool.catId);
  const ToolComponent = TOOL_COMPONENTS[toolId];

  // Update browser tab title with SEO prefix
  useEffect(() => {
    document.title = `Free Online ${tool.name} – FreeToolKit`;
    return () => { document.title = 'FreeToolKit – Free Online Tools for Students & Developers'; };
  }, [tool.name]);

  const similarTools = cat.tools.filter(t => t.id !== toolId).slice(0, 6);

  return (
    <div className="tool-page fade-in">
      <button className="tool-page-back" onClick={() => navigate(`#/category/${tool.catId}`)}>
        <Icon name="chevron-left" size={16} color="var(--text-muted)" />
        {cat.shortName} Tools
      </button>

      <div className="tool-page-header">
        <div className="tool-page-icon" style={{ background: cat.bg }}>
          <ToolIcon toolId={toolId} catId={tool.catId} size={22} color={cat.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h1 className="tool-page-title">Free Online {tool.name}</h1>
            <span style={{ background: cat.bg, color: cat.color, padding: '2px 8px', borderRadius: 999, fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
              {cat.shortName}
            </span>
          </div>
          <p className="tool-page-desc">{tool.desc}</p>
        </div>
      </div>

      {ToolComponent ? <ToolComponent /> : <ComingSoon name={tool.name} />}

      {similarTools.length > 0 && (
        <div className="similar-tools">
          <div className="similar-tools-title">
            <Icon name="link" size={14} color="var(--text-muted)" style={{marginRight:5}} />
            Similar Tools You Might Like
          </div>
          <div className="similar-tools-grid">
            {similarTools.map(t => (
              <div key={t.id} className="similar-tool-card"
                style={{ borderColor: 'var(--border)' }}
                onMouseOver={e => e.currentTarget.style.borderColor = cat.color}
                onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
                onClick={() => navigate(`#/${t.id}`)}>
                <div className="similar-tool-icon">
                  <ToolIcon toolId={t.id} catId={cat.id} size={18} color={cat.color} />
                </div>
                <div className="similar-tool-name">{t.name}</div>
                <div className="similar-tool-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ToolBlog toolId={toolId} catColor={cat.color} />
      <div style={{ height: 40 }} />
    </div>
  );
}

function _OldComingSoon_REMOVED({ name }) {
  // replaced below with note-aware version
}

// ============================================================
// NOT FOUND
// ============================================================
function NotFound({ navigate }) {
  return (
    <main className="main not-found">
      <div className="not-found-emoji">🔍</div>
      <h2>Page Not Found</h2>
      <p>We couldn't find what you were looking for.</p>
      <button className="btn btn-primary" onClick={() => navigate('#/')}>Go Home</button>
    </main>
  );
}

// ============================================================
// ============================================================
//   TOOL IMPLEMENTATIONS
// ============================================================
// ============================================================

