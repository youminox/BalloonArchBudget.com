"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggested_options?: string[];
  recommended_articles?: { slug: string; title: string; category?: string }[];
}

const DEFAULT_WELCOME =
  "Hi! I'm the BalloonArchBudget.com AI Stylist. Share your arch length, event type, or equipment question—I'll calculate balloon counts, suggest a US client quote, or compare Amazon pumps, latex brands, and Chiara arch frames.";

const STARTER_PROMPTS = [
  "How many balloons for a 12ft organic arch?",
  "How much should I charge for a Chiara backdrop + garland?",
  "Lagenda B322 vs Idaodan 600W pump—which should I buy?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("anon");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggested_options: STARTER_PROMPTS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("bab_visitor_id");
      if (stored) {
        setVisitorId(stored);
      } else {
        const next = `v_${Math.random().toString(36).slice(2, 11)}`;
        window.localStorage.setItem("bab_visitor_id", next);
        setVisitorId(next);
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.config) {
          if (data.config.is_enabled === false) setEnabled(false);
          if (data.config.welcome_message) {
            setMessages([
              {
                role: "assistant",
                content: data.config.welcome_message,
                suggested_options: STARTER_PROMPTS,
              },
            ]);
          }
        }
      })
      .catch(() => {
        // graceful fallback
      });

    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  if (!enabled) return null;

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const json = await res.json();
      if (json?.session_id) setSessionId(json.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            json?.reply ||
            "I can help estimate your arch balloon count, DIY budget, or client quote. Try our interactive calculator right on the homepage!",
          suggested_options: Array.isArray(json?.suggested_options)
            ? json.suggested_options
            : undefined,
          recommended_articles: Array.isArray(json?.recommended_articles)
            ? json.recommended_articles
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment, or use our free interactive Balloon Arch Calculator at the top of the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const trackClick = (art: { slug: string; title: string; category?: string }) => {
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: art.slug,
        article_title: art.title,
        category: art.category || "",
        target_url: `https://balloonarchbudget.com/${art.slug}/`,
        page_url: window.location.href,
      }),
    }).catch(() => {});
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#e4e4df] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0A0A0A] px-5 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#0028D8] via-[#FF1E8A] to-[#FF5A00]" />
              <div>
                <p className="text-xs font-display font-bold leading-none">
                  BalloonArchBudget AI Stylist
                </p>
                <p className="mt-0.5 text-[10px] text-white/65">
                  Instant arch math &amp; Amazon gear advice
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs font-bold text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[#F8F8F6] p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#0A0A0A] text-white"
                      : "border border-[#e4e4df] bg-white text-[#1c1c1a]"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommended_articles && m.recommended_articles.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.recommended_articles.map((art) => (
                      <a
                        key={art.slug}
                        href={`/${art.slug}/`}
                        onClick={() => trackClick(art)}
                        className="block rounded-xl border border-[#0028D8]/25 bg-white px-3 py-2 text-[11px] font-semibold text-[#0028D8] hover:bg-[#0028D8]/5"
                      >
                        Guide: {art.title} →
                      </a>
                    ))}
                  </div>
                )}

                {m.suggested_options && m.suggested_options.length > 0 && idx === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                    {m.suggested_options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#d6d6d0] bg-white px-3 py-1 text-[11px] font-medium text-[#2a2a26] hover:border-[#0A0A0A] hover:text-[#0A0A0A] cursor-pointer text-left"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#e4e4df] bg-white px-3.5 py-2 text-xs text-[#6b6b66]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF1E8A] animate-pulse" />
                Calculating arch specs...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#e4e4df] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about arch counts, pricing, pumps..."
              className="flex-1 rounded-xl border border-[#d6d6d0] bg-[#F8F8F6] px-3 py-2 text-xs text-[#0A0A0A] focus:border-[#0028D8] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0A0A0A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0028D8] disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open BalloonArchBudget AI Stylist Chat"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A0A0A] px-5 py-3 text-xs font-bold text-white shadow-xl hover:bg-[#0028D8] transition-all cursor-pointer"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#00E676] via-[#FF1E8A] to-[#FF5A00]" />
          <span>Ask Balloon Stylist AI</span>
        </button>
      )}
    </div>
  );
}
