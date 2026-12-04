import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  GraduationCap,
  Menu,
  MessageCircle,
  Plus,
  Sparkles,
  Target,
  X,
} from 'lucide-react';

type Message = { role: 'tutor' | 'student'; text: string };

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology'];
const suggestions = [
  'Explain a difficult concept',
  'Help me prepare for an exam',
  'Create a study plan',
];

function App() {
  const [subject, setSubject] = useState('Mathematics');
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = prompt.trim();
    if (!question) return;

    setMessages((current) => [
      ...current,
      { role: 'student', text: question },
      {
        role: 'tutor',
        text: `Let's work through that ${subject.toLowerCase()} question together. What do you already know about it? Share your starting point, and I'll guide you step by step.`,
      },
    ]);
    setPrompt('');
  }

  function startSuggestion(text: string) {
    setPrompt(text);
    document.querySelector<HTMLTextAreaElement>('#question')?.focus();
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#home" aria-label="LearnPilot home">
          <span className="brand-icon"><GraduationCap size={22} /></span>
          <span>learnpilot<span className="brand-ai">.ai</span></span>
        </a>
        <button className="new-chat" onClick={() => setMessages([])}>
          <Plus size={17} /> New session <span className="shortcut">⌘ K</span>
        </button>
        <div className="side-label">YOUR LEARNING</div>
        <button className="nav-item active"><MessageCircle size={17} /> Tutor chat</button>
        <button className="nav-item"><BookOpen size={17} /> Study materials</button>
        <button className="nav-item"><Target size={17} /> Learning goals</button>
        <div className="side-label recent-label">RECENT SESSIONS</div>
        <button className="recent-item">Quadratic equations</button>
        <button className="recent-item">Forces and motion</button>
        <button className="recent-item">Cell structure review</button>
        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-icon"><Sparkles size={16} /></div>
            <div><strong>Keep your streak going</strong><span>You're making great progress!</span></div>
          </div>
          <button className="profile"><span className="avatar">JS</span><span className="profile-copy"><strong>Student</strong><span>Free plan</span></span><ChevronDown size={16} /></button>
        </div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <main className="main-panel" id="home">
        <header className="topbar">
          <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>Tutor chat</strong></div>
          <div className="topbar-right"><span className="online-dot" /> AI tutor ready</div>
        </header>

        <section className="workspace">
          <div className="chat-column">
            {messages.length === 0 ? (
              <div className="welcome">
                <div className="welcome-mark"><Sparkles size={22} /></div>
                <div className="eyebrow">YOUR PERSONAL LEARNING SPACE</div>
                <h1>Make today a little<br className="desktop-break" /> <span>more curious.</span></h1>
                <p>Ask anything, explore a tricky topic, or make a plan.<br className="desktop-break" /> Your AI tutor is here to help you learn with confidence.</p>

                <div className="subject-picker">
                  <span>I'm studying</span>
                  <div className="subject-options">
                    {subjects.map((item) => (
                      <button key={item} className={`subject-chip ${subject === item ? 'selected' : ''}`} onClick={() => setSubject(item)}>
                        {subject === item && <Check size={13} />}{item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="suggestions">
                  {suggestions.map((item, index) => (
                    <button className="suggestion" key={item} onClick={() => startSuggestion(item)}>
                      <span className={`suggestion-icon suggestion-${index}`}>
                        {index === 0 ? <Sparkles size={16} /> : index === 1 ? <Target size={16} /> : <BookOpen size={16} />}
                      </span>
                      <span>{item}</span><span className="suggestion-arrow">↗</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="conversation" aria-live="polite">
                <div className="conversation-heading"><span className="welcome-mark small-mark"><Sparkles size={17} /></span><div><h2>Let's figure it out</h2><p>{subject} · Learning together</p></div></div>
                {messages.map((message, index) => (
                  <div className={`message-row ${message.role}`} key={`${index}-${message.text}`}>
                    <span className="message-avatar">{message.role === 'tutor' ? <Sparkles size={15} /> : 'JS'}</span>
                    <div className="message-content"><span className="message-author">{message.role === 'tutor' ? 'LearnPilot' : 'You'}</span><p>{message.text}</p></div>
                  </div>
                ))}
              </div>
            )}

            <div className="composer-wrap">
              <form className="composer" onSubmit={sendMessage}>
                <textarea id="question" value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }} placeholder={`Ask me anything about ${subject.toLowerCase()}...`} rows={2} aria-label="Your question" />
                <div className="composer-footer"><span><span className="keyboard-key">↵</span> to send <span className="composer-divider">·</span> shift + ↵ for a new line</span><button className="send-button" type="submit" disabled={!prompt.trim()} aria-label="Send question"><ArrowUp size={18} /></button></div>
              </form>
              <div className="disclaimer"><Sparkles size={12} /> AI can make mistakes. Check important information.</div>
            </div>
          </div>

          <aside className="right-rail">
            <div className="rail-heading"><h3>Your learning</h3><button className="icon-button" aria-label="More learning options"><ChevronDown size={17} /></button></div>
            <div className="streak-card"><div className="streak-top"><div className="streak-icon"><Clock3 size={17} /></div><span className="streak-tag">THIS WEEK</span></div><div className="streak-number">3 <span>days</span></div><p>You're building a great habit. Keep it up!</p><div className="week-dots">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <div className="day" key={`${day}-${index}`}><span className={index < 3 ? 'day-done' : ''}>{index < 3 ? <Check size={12} /> : '·'}</span><small>{day}</small></div>)}</div></div>
            <div className="rail-section"><div className="section-heading"><h3>Study focus</h3><button>See all</button></div><div className="focus-card"><div className="focus-top"><span className="focus-subject">{subject}</span><span className="focus-percent">68%</span></div><div className="progress-track"><span /></div><p>Keep practicing to reach your goal</p></div></div>
            <div className="rail-tip"><div className="tip-icon"><Sparkles size={15} /></div><div><strong>A little tip</strong><p>Explaining a concept in your own words is a great way to remember it.</p></div></div>
            <div className="session-note"><span className="note-dot" /> Your session is private</div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default App;
