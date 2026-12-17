 "use client";

import { useMemo, useState } from "react";

const categories = ["OPEN", "OBC", "SC", "ST", "EWS", "VJ/DT", "NT-1", "NT-2", "NT-3", "SBC"];
const branches = [
  "All branches",
  "Computer Science and Engineering",
  "Computer Engineering",
  "Information Technology",
  "Artificial Intelligence and Data Science",
  "Robotics and Automation",
  "Electronics and Telecommunication",
  "Mechanical Engineering",
  "Civil Engineering",
];

type Section = "dashboard" | "predictor" | "cutoffs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [section, setSection] = useState<Section>("dashboard");
  const [percentile, setPercentile] = useState("");
  const [category, setCategory] = useState("OPEN");
  const [seatType, setSeatType] = useState("Regular CAP");
  const [branch, setBranch] = useState("All branches");
  const [year, setYear] = useState("2026-27");
  const [round, setRound] = useState("CAP Round I");
  const [searched, setSearched] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi! Ask me about MHT-CET categories, branches, colleges or cutoff planning.",
    },
  ]);

  const validPercentile = useMemo(() => {
    if (!percentile.trim()) return false;
    const value = Number(percentile);
    return Number.isFinite(value) && value >= 0 && value <= 100;
  }, [percentile]);

  function runSearch() {
    setSearched(true);
    setSection("predictor");
  }

  function nav(next: Section) {
    setSection(next);
    setSearched(false);
  }

  async function sendChat() {
    const message = chatInput.trim();
    if (!message || chatLoading) return;

    const nextMessages: ChatMessage[] = [...chatMessages, { role: "user", content: message }];
    setChatMessages(nextMessages);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The assistant could not respond.");
      }

      setChatMessages((current) => [
        ...current,
        { role: "assistant", content: data.message },
      ]);
    } catch (error) {
      setChatMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error instanceof Error
            ? error.message
            : "The assistant is unavailable right now.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => nav("dashboard")}>
          CET<span>VERSE</span>
          <small>YOUR FUTURE. YOUR COLLEGE.</small>
        </a>
        <div className="nav-label">WORKSPACE</div>
        <button className={`nav-item ${section === "dashboard" ? "selected" : ""}`} onClick={() => nav("dashboard")}>◈ <span>Dashboard</span></button>
        <button className={`nav-item ${section === "predictor" ? "selected" : ""}`} onClick={() => nav("predictor")}>⌕ <span>College predictor</span></button>
        <button className={`nav-item ${section === "cutoffs" ? "selected" : ""}`} onClick={() => nav("cutoffs")}>▤ <span>Cutoff explorer</span></button>
        <div className="sidebar-foot">
          <div className="status-dot" /> Prototype environment
          <small>Version 0.1 · Data integration pending</small>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div>
            <div className="eyebrow">MAHARASHTRA · ENGINEERING ADMISSIONS</div>
            <h1>{section === "dashboard" ? "Your admission command centre." : section === "predictor" ? "College predictor" : "Historical cutoff explorer"}</h1>
          </div>
          <div className="profile"><div className="profile-avatar">S</div><div><b>Student</b><small>Preview account</small></div></div>
        </header>

        {section === "dashboard" && <>
          <section className="hero">
            <div className="hero-copy">
              <div className="chip"><i /> MHT-CET COLLEGE DISCOVERY</div>
              <h2>Make your next<br /><span>move count.</span></h2>
              <p>Explore engineering colleges, compare historical cutoffs and plan your admission journey with clarity.</p>
              <button className="primary" onClick={() => nav("predictor")}>Explore my colleges <b>↗</b></button>
            </div>
            <div className="orb-wrap" aria-hidden="true"><div className="orb"><div className="orb-core" /></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orb-caption">YOUR NEXT<br />CHAPTER</div></div>
            <div className="hero-glow" />
          </section>

          <div className="section-heading"><div><div className="eyebrow">YOUR TOOLS</div><h2>Everything in one place</h2></div><span className="live-label"><i /> PLATFORM PREVIEW</span></div>
          <div className="stat-grid">
            <article className="stat-card"><div className="stat-icon violet">◎</div><span>Cutoff archive</span><strong>3 years</strong><small>Historical comparison target</small></article>
            <article className="stat-card"><div className="stat-icon blue">⌖</div><span>Seat classifications</span><strong>10+</strong><small>Categories and seat types</small></article>
            <article className="stat-card"><div className="stat-icon mint">↗</div><span>Student access</span><strong>Free</strong><small>Core predictor planned free</small></article>
          </div>

          <div className="section-heading"><div><div className="eyebrow">BROWSE CUTOFFS</div><h2>Choose your category</h2></div></div>
          <div className="category-grid">
            {categories.map((item) => <button key={item} className={`category-card ${category === item ? "active" : ""}`} onClick={() => { setCategory(item); nav("predictor"); }}><b>{item}</b><span>View category cutoffs ↗</span></button>)}
            <button className={`category-card tfws-card ${seatType === "TFWS" ? "active" : ""}`} onClick={() => { setSeatType("TFWS"); nav("predictor"); }}><b>TFWS</b><span>Tuition Fee Waiver Scheme ↗</span></button>
          </div>
        </>}

        {section === "predictor" && <section className="content-panel">
          <div className="panel-intro"><div className="eyebrow">PERSONALISED SEARCH</div><h2>Find colleges for your percentile.</h2><p>Enter your details to prepare a cutoff comparison. Actual matching will activate after official PDF data is processed and verified.</p></div>
          <div className="form-grid">
            <label className="field full"><span>Your MHT-CET percentile</span><input inputMode="decimal" value={percentile} onChange={(e) => { setPercentile(e.target.value); setSearched(false); }} placeholder="Example: 92.456789" /></label>
            <label className="field"><span>Candidate category</span><select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="field"><span>Seat type</span><select value={seatType} onChange={(e) => setSeatType(e.target.value)}><option>Regular CAP</option><option>TFWS</option></select></label>
            <label className="field full"><span>Preferred engineering branch</span><select value={branch} onChange={(e) => setBranch(e.target.value)}>{branches.map((b) => <option key={b}>{b}</option>)}</select></label>
            <label className="field"><span>Cutoff year</span><select value={year} onChange={(e) => setYear(e.target.value)}><option>2026-27</option><option>2025-26</option><option>2024-25</option></select></label>
            <label className="field"><span>CAP round</span><select value={round} onChange={(e) => setRound(e.target.value)}><option>CAP Round I</option><option>CAP Round II</option><option>CAP Round III</option></select></label>
          </div>
          <button className="primary search-button" onClick={runSearch}>Compare cutoff data <b>→</b></button>
          {searched && <div className="notice"><b>{validPercentile ? "Search details saved for this preview." : "Enter a valid percentile between 0 and 100."}</b><p>{validPercentile ? `Percentile ${percentile} · ${category} · ${seatType} · ${year} · ${round}. No verified cutoff records are connected yet, so college matches are not displayed.` : "Please check the percentile and try again."}</p></div>}
          <div className="data-warning"><b>Important:</b> Historical cutoff is a reference, not an admission guarantee. Seat eligibility, candidature, gender, Home University and official CAP rules also matter. TFWS eligibility is assessed separately.</div>
        </section>}

        {section === "cutoffs" && <section className="content-panel">
          <div className="panel-intro"><div className="eyebrow">OFFICIAL DATA ARCHIVE</div><h2>Explore historical cutoffs.</h2><p>Browse verified college, course, category, seat-type and CAP-round records once the source PDFs have been processed.</p></div>
          <div className="archive-card"><div className="archive-icon">▤</div><div><b>2026–27 · CAP Round I PDF</b><p>Uploaded source identified in this project conversation. Import and validation are still pending.</p><span className="pending-tag">AWAITING DATA PROCESSING</span></div></div>
          <div className="archive-card"><div className="archive-icon">＋</div><div><b>2025–26 and 2024–25</b><p>Add previous-year official PDFs to enable a three-year comparison.</p></div></div>
          <div className="data-warning">The current dashboard does not invent cutoff values. Only verified records from official source files will appear in results.</div>
        </section>}

        <footer>© 2026 CETVERSE <span>Built for clearer college decisions.</span></footer>
      </section>

      {chatOpen && (
        <aside className="chat-panel" aria-label="ChatGPT admissions assistant">
          <header className="chat-header">
            <div>
              <span className="chat-status" />
              <b>CETVERSE AI</b>
              <small>Admissions assistant</small>
            </div>
            <button type="button" className="chat-close" onClick={() => setChatOpen(false)} aria-label="Close assistant">×</button>
          </header>
          <div className="chat-messages">
            {chatMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`chat-message ${message.role}`}>
                {message.content}
              </div>
            ))}
            {chatLoading && <div className="chat-message assistant chat-loading">Thinking…</div>}
          </div>
          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              void sendChat();
            }}
          >
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              placeholder="Ask about cutoffs..."
              aria-label="Message CETVERSE AI"
            />
            <button type="submit" disabled={chatLoading || !chatInput.trim()} aria-label="Send message">→</button>
          </form>
        </aside>
      )}
      <button type="button" className="chat-launcher" onClick={() => setChatOpen((open) => !open)} aria-label={chatOpen ? "Close ChatGPT assistant" : "Open ChatGPT assistant"}>
        <span>{chatOpen ? "×" : "✦"}</span>
        {!chatOpen && <b>Ask AI</b>}
      </button>
    </main>
  );
}