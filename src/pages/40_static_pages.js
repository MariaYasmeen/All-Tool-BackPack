// ============================================================
// STATIC PAGES
// ============================================================

function AboutPage({ navigate }) {
  return (
    <main className="static-page fade-in">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#eef0ff', color: '#6366f1', padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        About FreeToolKit
      </div>
      <h1>The Free All-in-One<br />Online Tool Platform</h1>
      <p className="lead">FreeToolKit is a fast, free, no-login platform with 100+ tools for students, developers, writers, and creators — all in one place.</p>

      <h2>🎯 Our Mission</h2>
      <p>We built FreeToolKit because too many useful tools are locked behind paywalls, email signups, or bloated apps. Every tool on FreeToolKit is free forever, works instantly in your browser, and requires zero account creation.</p>

      <h2>⚡ Why FreeToolKit?</h2>
      <ul>
        <li><strong>100+ tools in 12 categories</strong> — writing, calculators, developer utilities, image tools, PDF tools, AI tools, and more</li>
        <li><strong>No login required</strong> — open any tool and start immediately</li>
        <li><strong>Privacy-first</strong> — most tools run entirely in your browser; no data is sent to servers</li>
        <li><strong>Lightning fast</strong> — lightweight, optimized, no heavy frameworks or trackers</li>
        <li><strong>Mobile friendly</strong> — responsive design works perfectly on any screen size</li>
        <li><strong>SEO-friendly URLs</strong> — every tool has a clean shareable link</li>
      </ul>

      <h2>🛠️ What We Offer</h2>
      <p>Our tools are organized into categories including Writing & Text, Typing & Productivity, Student Academic Tools, Calculators, Developer Tools, AI-Powered Tools, Image Tools, Document & PDF Tools, Career Tools, Utility Tools, and Data & Analysis. New tools are added regularly.</p>

      <h2>🔒 Privacy</h2>
      <p>We respect your privacy. Sensitive operations like file compression, image resizing, and text analysis all happen locally in your browser. We do not store, read, or transmit your files or text. See our <span style={{ color: '#6366f1', cursor: 'pointer', fontWeight: 600 }} onClick={() => navigate('#/privacy')}>Privacy Policy</span> for full details.</p>

      <h2>📬 Contact Us</h2>
      <p>Have a suggestion for a new tool, found a bug, or want to partner with us? <span style={{ color: '#6366f1', cursor: 'pointer', fontWeight: 600 }} onClick={() => navigate('#/contact')}>Get in touch →</span></p>

      <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn btn-primary" onClick={() => navigate('#/')}>🔧 Explore Tools</button>
        <button className="btn btn-secondary" onClick={() => navigate('#/faq')}>❓ Read FAQ</button>
      </div>
    </main>
  );
}

const FAQS = [
  { q: 'Is FreeToolKit completely free?', a: 'Yes — every tool on FreeToolKit is 100% free, forever. No subscriptions, no freemium limits, no credit card required.' },
  { q: 'Do I need to create an account?', a: 'No. Zero sign-up required. Open any tool and use it immediately. Your notes and to-do lists are saved in your browser\'s local storage.' },
  { q: 'Are my files and data safe?', a: 'Yes. Most tools (image compressor, PDF tools, text analyzers) run entirely in your browser using JavaScript. Your data is never uploaded to our servers.' },
  { q: 'What tools does FreeToolKit have?', a: 'Over 100 tools across 12 categories: word counter, GPA calculator, typing speed test, JSON formatter, image compressor, PDF merge, AI essay writer, password generator, QR code generator, unit converter, and many more.' },
  { q: 'Does FreeToolKit work on mobile?', a: 'Yes. FreeToolKit is fully responsive and works on all screen sizes — smartphones, tablets, and desktops.' },
  { q: 'How do I find a specific tool?', a: 'Use the search bar at the top of the page. Start typing any tool name and results appear instantly. You can also browse by category using the filter pills.' },
  { q: 'How accurate is the AI Word Counter / Reading Time tool?', a: 'The word counter splits on whitespace and handles edge cases (em-dashes, contractions). Reading time uses the industry-standard 200 WPM average, configurable up to 500 WPM.' },
  { q: 'Can I use FreeToolKit offline?', a: 'Most tools work without an internet connection once the page has loaded, since they run in JavaScript in your browser. AI-powered tools require an internet connection.' },
  { q: 'How do I suggest a new tool?', a: 'Use the Contact page to send us your idea. We review all suggestions and prioritize based on demand.' },
  { q: 'Does FreeToolKit have ads?', a: 'We keep ads minimal and non-intrusive to keep the service free. We never sell your data to advertisers.' },
  { q: 'What is the Zakat Calculator based on?', a: 'It calculates 2.5% of total eligible wealth above the Nisab threshold (silver standard). Always consult a scholar for personal religious guidance.' },
  { q: 'How does the AI Essay / Email tool work?', a: 'It uses the Claude AI API (by Anthropic) to generate content based on your prompt. Results are AI-generated — always review before using.' },
];

function FAQPage() {
  const [open, setOpen] = useState(null);
  return (
    <main className="static-page fade-in">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff8ed', color: '#f59e0b', padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Help & Support
      </div>
      <h1>Frequently Asked<br />Questions</h1>
      <p className="lead">Everything you need to know about FreeToolKit — tools, privacy, features, and more.</p>
      <div style={{ marginBottom: 40 }}>
        {FAQS.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              <span>{item.q}</span>
              <span style={{ color: '#6366f1', fontWeight: 800, fontSize: 18, flexShrink: 0 }}>{open === i ? '−' : '+'}</span>
            </div>
            {open === i && <div className="faq-a">{item.a}</div>}
          </div>
        ))}
      </div>
      <div style={{ background: '#eef0ff', borderRadius: 16, padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>🤔</div>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Still have questions?</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>We're happy to help. Reach out and we'll get back to you.</div>
        <a href="mailto:hello@FreeToolKit.app" className="btn btn-primary" style={{ textDecoration: 'none' }}>✉️ Email Us</a>
      </div>
    </main>
  );
}

function PrivacyPage() {
  return (
    <main className="static-page fade-in">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#f7fee7', color: '#84cc16', padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Legal
      </div>
      <h1>Privacy Policy</h1>
      <p className="lead">Last updated: January 2025. We take your privacy seriously. Here's exactly how FreeToolKit handles your data.</p>

      <h2>1. Data We Collect</h2>
      <p>FreeToolKit collects <strong>minimal data</strong>. When you use our tools, we may collect:</p>
      <ul>
        <li><strong>Anonymous usage analytics</strong> — which tools are used, how often, general browser/device type. No personal information is included.</li>
        <li><strong>Contact form submissions</strong> — your name and email if you voluntarily submit a contact form.</li>
        <li><strong>Local storage</strong> — Notes and to-do lists are saved entirely in your browser's local storage. We cannot access this data.</li>
      </ul>

      <h2>2. Data We Do NOT Collect</h2>
      <ul>
        <li>Your files (images, PDFs, documents) — these are processed locally in your browser</li>
        <li>Text you enter into tools (word counter, calculators, etc.)</li>
        <li>Passwords you generate or check</li>
        <li>Any personally identifiable information unless voluntarily submitted</li>
      </ul>

      <h2>3. Cookies</h2>
      <p>FreeToolKit uses essential cookies for basic site functionality and anonymous analytics (page views). We do not use advertising cookies or third-party tracking cookies. You can disable cookies in your browser settings without losing tool functionality.</p>

      <h2>4. Third-Party Services</h2>
      <p>AI-powered tools (AI Essay, AI Email, etc.) send your prompt text to the Anthropic Claude API to generate responses. Please do not include sensitive personal information in AI tool prompts. Anthropic's privacy policy governs that data.</p>

      <h2>5. Data Retention</h2>
      <p>We retain anonymous analytics data for 90 days. Contact form submissions are deleted within 30 days of resolution. We do not sell, rent, or share your data with third parties for marketing purposes.</p>

      <h2>6. Your Rights</h2>
      <p>You have the right to request deletion of any data associated with your contact submissions. Email us at <a href="mailto:privacy@FreeToolKit.app" style={{ color: '#6366f1' }}>privacy@FreeToolKit.app</a> for any privacy requests.</p>

      <h2>7. Changes to This Policy</h2>
      <p>We may update this policy occasionally. Material changes will be announced on the homepage. Continued use of FreeToolKit constitutes acceptance of the updated policy.</p>

      <h2>8. Contact</h2>
      <p>For privacy-related questions: <a href="mailto:privacy@FreeToolKit.app" style={{ color: '#6366f1' }}>privacy@FreeToolKit.app</a></p>
    </main>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', msg: '' });
  const [sent, setSent] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = () => { if (form.name && form.email && form.msg) setSent(true); };

  return (
    <main className="static-page fade-in">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fdf2f8', color: '#ec4899', padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Get In Touch
      </div>
      <h1>Contact Us</h1>
      <p className="lead">Have a question, suggestion, or bug report? We'd love to hear from you. Most messages get a reply within 24 hours.</p>

      <div className="contact-grid">
        {[
          ['📧', 'Email', 'hello@FreeToolKit.app'],
          ['🐦', 'Twitter', '@FreeToolKitapp'],
          ['💬', 'Response Time', 'Within 24 hours'],
          ['🌍', 'Availability', 'Available worldwide'],
        ].map(([icon, label, val]) => (
          <div key={label} className="contact-card">
            <div className="contact-card-icon">{icon}</div>
            <div className="contact-card-label">{label}</div>
            <div className="contact-card-val">{val}</div>
          </div>
        ))}
      </div>

      {sent ? (
        <div style={{ background: '#ecfdf5', border: '1px solid #10b981', borderRadius: 16, padding: '32px', textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
          <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Message Sent!</div>
          <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>Thanks {form.name}! We'll reply to {form.email} within 24 hours.</div>
        </div>
      ) : (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '28px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div><label className="label">Your Name *</label><input type="text" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Ahmed Khan" /></div>
            <div><label className="label">Email Address *</label><input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" /></div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Subject</label>
            <select value={form.subject} onChange={e => set('subject', e.target.value)}>
              <option value="">Select a topic…</option>
              <option>Tool Suggestion</option>
              <option>Bug Report</option>
              <option>General Question</option>
              <option>Partnership / Collaboration</option>
              <option>Privacy Request</option>
            </select>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label className="label">Message *</label>
            <textarea value={form.msg} onChange={e => set('msg', e.target.value)} placeholder="Tell us what's on your mind…" style={{ minHeight: 140 }} />
          </div>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!form.name || !form.email || !form.msg}>
            ✉️ Send Message
          </button>
        </div>
      )}
    </main>
  );
}

