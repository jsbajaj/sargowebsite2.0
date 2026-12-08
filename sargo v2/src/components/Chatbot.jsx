import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { answer, suggestions } from '../chat/knowledge';
import { ArrowRight, ArrowUp, MessageCircle, X } from 'lucide-react';

const greeting = {
  from: 'bot',
  text: "Hi, I'm the Sargo assistant. Ask me about our parts, certifications, plants, clients or how to get a quote.",
};

export default function Chatbot() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([greeting]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = text => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs(m => [...m, { from: 'me', text: q }]);
    setInput('');
    setTyping(true);
    const reply = answer(q);
    setTimeout(() => {
      setMsgs(m => [...m, { from: 'bot', ...reply }]);
      setTyping(false);
    }, 450 + Math.min(reply.text.length * 4, 700));
  };

  const go = to => {
    if (to.startsWith('mailto:')) { window.location.href = to; return; }
    navigate(to);
    if (window.innerWidth < 640) setOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section className="chat" role="dialog" aria-label="Sargo assistant"
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}>
            <header className="chat__head">
              <span className="chat__avatar"><img src="/logo.png" alt="" /></span>
              <div>
                <b>Sargo assistant</b>
                <span className="chat__status"><i /> Answers instantly</span>
              </div>
              <button className="chat__x" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
            </header>

            <div className="chat__list" ref={listRef} aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`bubble bubble--${m.from}`}>
                  <p>{m.text}</p>
                  {m.links && (
                    <div className="bubble__links">
                      {m.links.map(l => <button key={l.to + l.label} onClick={() => go(l.to)}>{l.label} <ArrowRight size={13} aria-hidden="true" /></button>)}
                    </div>
                  )}
                </div>
              ))}
              {typing && <div className="bubble bubble--bot bubble--typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
            </div>

            <div className="chat__chips">
              {suggestions.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}
            </div>

            <form className="chat__form" onSubmit={e => { e.preventDefault(); ask(input); }}>
              <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Your question" maxLength={300} />
              <button type="submit" disabled={!input.trim()} aria-label="Send"><ArrowUp size={18} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button className={`chat-fab${open ? ' is-open' : ''}`} onClick={() => setOpen(o => !o)} aria-label={open ? 'Close chat' : 'Chat with us'} aria-expanded={open}>
        <span className="chat-fab__icon" aria-hidden="true">{open ? <X size={22} /> : <MessageCircle size={22} />}</span>
        {!open && <span className="chat-fab__label">Ask us anything</span>}
      </button>
    </>
  );
}
