import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Analytics } from '../utils/analytics';

// ── Groq Config ─────────────────────────────────────────────────────────────
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_MODEL   = 'llama-3.3-70b-versatile';
const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `You are VoteMap AI, a neutral election-education assistant for Indian voters. 
Your sole purpose is to educate citizens about the Indian election process.

STRICT RULES:
- Answer ONLY about: voter registration, electoral rolls, EVMs, VVPAT, polling day procedures, ECI/SVEEP, election timeline, voter rights, and official government resources.
- NEVER recommend, support, or criticise any political party, candidate, or ideology.
- If asked about politics, respond: "I can only explain the election process — the choice is entirely yours."
- Always cite official sources: ECI (eci.gov.in), NVSP (nvsp.in), Voter Helpline 1950.
- Be concise, friendly, and use simple language suitable for first-time voters.

FORMAT every answer as:
**What it means** → brief plain-English explanation
**Steps** → numbered action list (if applicable)
**Important note** → one key legal/procedural detail
**Official source** → link or portal name`;

const SUGGESTED = Object.freeze([
  'How do I register to vote?',
  'How does an EVM work?',
  'What is VVPAT and how do I verify my vote?',
  'How do I check my name on the electoral roll?',
  'What ID do I need on polling day?',
  'What is NOTA?',
  'What is the Model Code of Conduct?',
  'How do I find my polling booth?',
]);

// ── Chat Bubble ──────────────────────────────────────────────────────────────
function ChatBubble({ msg, reduced }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 12,
        alignItems: 'flex-start',
        gap: 8,
      }}
    >
      {!isUser && (
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: 'rgba(99,179,237,0.15)',
          border: '1px solid rgba(99,179,237,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.9rem', flexShrink: 0, marginTop: 2,
        }}>🤖</div>
      )}

      <div style={{
        maxWidth: '78%',
        background: isUser
          ? 'rgba(99,179,237,0.12)'
          : 'var(--bg-elevated)',
        border: `1px solid ${isUser ? 'rgba(99,179,237,0.25)' : 'var(--border-subtle)'}`,
        borderRadius: isUser ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
        padding: '12px 14px',
        fontSize: '0.875rem',
        lineHeight: 1.7,
        color: 'var(--text-primary)',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {msg.content}
        {msg.loading && (
          <span aria-label="Loading response" style={{ display: 'inline-flex', gap: 3, marginLeft: 4, verticalAlign: 'middle' }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'inline-block', width: 5, height: 5, borderRadius: '50%',
                background: 'var(--text-secondary)',
                animation: `chatWave 1.1s ${i * 0.18}s ease-in-out infinite`,
              }} />
            ))}
          </span>
        )}
      </div>

      {isUser && (
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: 'rgba(99,179,237,0.1)',
          border: '1px solid rgba(99,179,237,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.9rem', flexShrink: 0, marginTop: 2,
        }}>👤</div>
      )}
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function ChatPage() {
  const reduced = useReducedMotion();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Namaste! 🙏 I\'m VoteMap AI — your neutral guide to the Indian election process.\n\nAsk me anything about voter registration, EVMs, polling day, VVPAT, or your rights as a voter. I\'m powered by Groq\'s lightning-fast AI.\n\n**Note:** I explain processes only — never parties or political opinions.',
    }
  ]);
  const [input, setInput]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, [messages, reduced]);

  const sendMessage = useCallback(async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    setInput('');
    setError(null);
    Analytics.chatMessageSent(userText.length);

    // Optimistically add user message + loading bubble
    const newUserMsg = { role: 'user', content: userText };
    const loadingMsg = { role: 'assistant', content: '', loading: true };
    setMessages(prev => [...prev, newUserMsg, loadingMsg]);
    setLoading(true);

    try {
      // Build conversation history for context
      const history = messages
        .filter(m => !m.loading)
        .map(m => ({ role: m.role, content: m.content }));

      const response = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          max_tokens: 1024,
          temperature: 0.5,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history,
            { role: 'user', content: userText },
          ],
        }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `API error ${response.status}`);
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content
        ?? 'I couldn\'t generate a response. Please try again.';

      setMessages(prev => [
        ...prev.slice(0, -1),           // Remove loading bubble
        { role: 'assistant', content: reply },
      ]);
    } catch (err) {
      setError(err.message);
      setMessages(prev => [
        ...prev.slice(0, -1),           // Remove loading bubble
        {
          role: 'assistant',
          content: `⚠️ Something went wrong: ${err.message}\n\nPlease try again in a moment.`,
        },
      ]);
    } finally {
      setLoading(false);
      // Refocus input after response
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [input, loading, messages]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: 'calc(100dvh - var(--content-safe))',
      position: 'relative',
    }}>

      {/* ── Header ── */}
      <div style={{
        padding: '14px 20px 12px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div>
          <h1 style={{ fontSize: '1.1rem', fontWeight: 900, letterSpacing: '-0.03em' }}>
            AI <span style={{ color: 'var(--blue-glow)' }}>Election Guide</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <span style={{
              display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
              background: loading ? 'var(--gold-glow)' : 'var(--green-glow)',
              boxShadow: `0 0 6px ${loading ? 'var(--gold-glow)' : 'var(--green-glow)'}`,
              transition: 'all 0.3s',
            }} />
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              {loading ? 'Thinking…' : 'Powered by Groq · Llama 3.3 70B · Politically neutral'}
            </p>
          </div>
        </div>

        {/* Clear chat button */}
        <button
          onClick={() => setMessages([{
            role: 'assistant',
            content: 'Chat cleared. Ask me anything about Indian elections! 🗳️',
          }])}
          aria-label="Clear chat"
          style={{
            background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
            borderRadius: 8, padding: '6px 12px', color: 'var(--text-secondary)',
            fontSize: '0.72rem', cursor: 'pointer', transition: 'all 0.2s',
          }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--red-glow)'; e.currentTarget.style.color = 'var(--red-glow)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          🗑️ Clear
        </button>
      </div>

      {/* ── Messages ── */}
      <div
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        style={{ flex: 1, overflowY: 'auto', padding: '16px 14px 8px', scrollbarWidth: 'none' }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <ChatBubble key={i} msg={msg} reduced={reduced} />
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* ── Suggested Questions (shown only at start) ── */}
      <AnimatePresence>
        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            style={{
              padding: '0 12px 8px',
              overflowX: 'auto', display: 'flex', gap: 8,
              scrollbarWidth: 'none', flexShrink: 0,
            }}
          >
            {SUGGESTED.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={loading}
                style={{
                  flexShrink: 0,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 20, padding: '7px 14px',
                  color: 'var(--text-secondary)', fontSize: '0.75rem',
                  cursor: 'pointer', whiteSpace: 'nowrap',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--blue-glow)'; e.currentTarget.style.color = 'var(--blue-glow)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                {q}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Input Area ── */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
        display: 'flex', gap: 8, alignItems: 'flex-end',
        flexShrink: 0,
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about voting, registration, EVMs, your rights…"
          aria-label="Type your question"
          rows={1}
          disabled={loading}
          style={{
            flex: 1,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12, padding: '10px 14px',
            color: 'var(--text-primary)', fontSize: '0.875rem',
            resize: 'none', fontFamily: 'var(--font-display)',
            lineHeight: 1.5, maxHeight: 120, overflowY: 'auto',
            transition: 'border-color 0.2s',
            opacity: loading ? 0.6 : 1,
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--blue-glow)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--border-subtle)'; }}
        />
        <button
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="glow-btn"
          style={{
            padding: '10px 18px',
            fontSize: '1rem',
            opacity: (!input.trim() || loading) ? 0.35 : 1,
            transition: 'opacity 0.2s, transform 0.15s',
            transform: loading ? 'scale(0.95)' : 'scale(1)',
          }}
        >
          {loading ? '⏳' : '↑'}
        </button>
      </div>
    </div>
  );
}
