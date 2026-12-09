"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AudioLines,
  Box,
  Download,
  MessageCircle,
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

type ActionCard =
  | { type: "demo" }
  | { type: "cv" }
  | { type: "contact" }
  | { type: "projects" };

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  cards?: ActionCard[];
}

interface SpeechRecInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: SpeechRecEvent) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
}
interface SpeechRecEvent {
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

const DEFAULT_SUGGESTIONS = [
  "Show your best projects",
  "What is your tech stack?",
  "Tell me about AeroDesk & ATV Roatan",
  "How can I hire or contact you?",
];

function localPortfolioBrain(raw: string): { text: string; cards?: ActionCard[]; sug?: string[] } {
  const q = raw.toLowerCase().trim();

  if (/\b(hi|hello|hey|salam|assalam|aoa|good morning|good evening)\b/.test(q) && q.length < 35) {
    return {
      text: `Hi! I'm Qasim's AI portfolio assistant. Ask me about Muhammad Qasim's production projects (AeroDesk, ATV Roatan, KissanMandi), tech stack, experience, or how to book a call.`,
      sug: DEFAULT_SUGGESTIONS,
    };
  }

  if (/\b(3d|webgl|three|demo|showcase)\b/.test(q)) {
    return {
      text: `You can explore all 8 of Muhammad Qasim's production platforms inside the interactive Three.js 3D WebGL cylinder right here — complete with custom shaders, raycasting, and ambient audio.`,
      cards: [{ type: "demo" }],
      sug: ["Show your best projects", "Download CV"],
    };
  }

  if (/\b(cv|resume|pdf|download)\b/.test(q)) {
    return {
      text: `Here is Muhammad Qasim's latest 2026 Full-Stack Software Engineer CV (PDF) covering Aadil Digital Apex, SafeX Solution Team Lead, NAVTTC Grade A+, and all production projects.`,
      cards: [{ type: "cv" }],
    };
  }

  if (/\b(aerodesk|flight|duffel|airline|ocr|passport|mrz)\b/.test(q)) {
    const p = PROJECTS[0];
    return {
      text: `**AeroDesk** is a B2B travel agency portal built with ${p.stack.slice(0, 6).join(", ")}. It connects live to Duffel Air API v2 for PNR/e-ticket issuance, interactive seat maps, and a WebRTC + Tesseract.js Live Camera Passport MRZ OCR scanner (60+ countries), deployed on Wasmer Edge WASI + TiDB Cloud.`,
      cards: [{ type: "projects" }, { type: "demo" }],
    };
  }

  if (/\b(atv|roatan|payment|stripe|paypal|pixelpay|hmac)\b/.test(q)) {
    return {
      text: `**ATV Roatan** (built at Aadil Digital Apex) is a live tour booking & multi-gateway commerce platform unifying **PixelPay 3DS**, **PayPal Orders v2**, and **Stripe PaymentIntents** with timing-safe HMAC-SHA256/512 verification, idempotent webhooks, a 12-module Edge-protected CMS, and 80+ 301 SEO redirects.`,
      cards: [{ type: "projects" }, { type: "contact" }],
    };
  }

  if (/\b(kissan|mandi|auction|socket|urdu|rtl|geo)\b/.test(q)) {
    return {
      text: `**KissanMandi** is a real-time zero-commission agricultural marketplace across 25+ Pakistani districts with Socket.io live bidding rooms, MongoDB 2dsphere geospatial search, 3-role RBAC with JWT rotation, and bilingual English/Urdu RTL i18n.`,
      cards: [{ type: "projects" }],
    };
  }

  if (/\b(project|work|portfolio|built|case study|apps)\b/.test(q)) {
    return {
      text: `Muhammad Qasim has shipped 8+ production platforms including **AeroDesk** (Duffel Air v2 + Passport OCR), **ATV Roatan** (3-gateway HMAC payments), **KissanMandi** (Socket.io live auctions), **Numetrical UK** (Next.js 16 local SEO), **Khadija Boutique** (Laravel 13 + IBFT/COD), **Qayam**, **FINDiT** (NAVTTC A+ capstone), and a **Gemini AI Chatbot PWA**.`,
      cards: [{ type: "projects" }, { type: "demo" }],
      sug: ["Tell me about AeroDesk & ATV Roatan", "What is your tech stack?"],
    };
  }

  if (/\b(skill|stack|tech|next|react|laravel|node|mongo|sql|php|ai|gsap|three)\b/.test(q)) {
    const summary = SKILL_GROUPS.map((g) => `${g.title}: ${g.items.slice(0, 5).join(", ")}`).join(" | ");
    return {
      text: `Muhammad Qasim's core stack spans **Next.js 16, React 19, TypeScript, Node.js/Express, Laravel 13 (PHP 8.3+), MongoDB, PostgreSQL, TiDB Cloud, Stripe/PayPal/PixelPay, Duffel Air API v2, Socket.io, Google Gemini API, and GSAP/Lenis/Three.js**. Summary — ${summary}.`,
      cards: [{ type: "cv" }],
      sug: ["Show your best projects", "How can I hire or contact you?"],
    };
  }

  if (/\b(experience|job|company|safex|aadil|navttc|intern|education|university|icp)\b/.test(q)) {
    const exp = EXPERIENCES.map((e) => `${e.role} at ${e.organization} (${e.period})`).join("; ");
    return {
      text: `Muhammad Qasim is pursuing a BS in Computer Science at **Islamia College University, Peshawar (ICP)** (Expected 2027). Experience: ${exp}.`,
      cards: [{ type: "cv" }],
    };
  }

  if (/\b(hire|contact|email|phone|whatsapp|book|call|available|rate|price|quote)\b/.test(q)) {
    return {
      text: `Muhammad Qasim is **${PROFILE.availability}** (Remote worldwide, ${PROFILE.timezone}). Email **${PROFILE.email}**, call/WhatsApp **${PROFILE.phone}**, or book a 30-minute discovery call directly on the Contact page.`,
      cards: [{ type: "contact" }],
    };
  }

  return {
    text: `I can walk you through Muhammad Qasim's production projects (**AeroDesk**, **ATV Roatan**, **KissanMandi**, **Numetrical**, **Khadija Boutique**), full-stack skills (Next.js 16, Laravel 13, Payments, AI), 3D showcase, or help you book a call. What would you like to explore?`,
    cards: [{ type: "projects" }, { type: "contact" }],
    sug: DEFAULT_SUGGESTIONS,
  };
}

export function AiAssistant() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>(DEFAULT_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(false);
  const [dictating, setDictating] = useState(false);

  // Voice Call Mode State (SafeX-style)
  const [voiceMode, setVoiceMode] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<"idle" | "listening" | "thinking" | "speaking" | "muted">("idle");
  const [voiceCaption, setVoiceCaption] = useState("");
  const [muted, setMuted] = useState(false);

  const logRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLButtonElement>(null);
  const voiceActiveRef = useRef(false);
  const mutedRef = useRef(false);
  const recogRef = useRef<SpeechRecInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  // Restore conversation from sessionStorage
  useEffect(() => {
    window.__openAiAgent = (prefill?: string) => {
      setOpen(true);
      if (prefill) {
        window.setTimeout(() => handleAsk(prefill), 180);
      }
    };
    try {
      const saved = sessionStorage.getItem("mq-ai-chat");
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    setMessages([
      {
        role: "assistant",
        text: `Hi! I'm **Qasim AI**. Ask me about Muhammad Qasim's full-stack projects, multi-gateway payments, Laravel 13 & Next.js 16 experience, or start a live voice conversation.`,
      },
    ]);
    return () => {
      delete window.__openAiAgent;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      try {
        sessionStorage.setItem("mq-ai-chat", JSON.stringify(messages.slice(-30)));
      } catch {
        // Ignore storage errors
      }
    }
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakText = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const clean = text.replace(/\*\*/g, "").replace(/`/g, "");
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "en-US";
      utter.rate = 1.04;
      let done = false;
      const fin = () => {
        if (done) return;
        done = true;
        resolve();
      };
      utter.onend = fin;
      utter.onerror = fin;
      window.setTimeout(fin, 4000 + clean.length * 80);
      window.speechSynthesis.speak(utter);
    });
  }, []);

  const listenOnce = useCallback(
    (onInterim?: (text: string) => void): Promise<string> => {
      return new Promise((resolve, reject) => {
        const w = window as unknown as {
          SpeechRecognition?: new () => SpeechRecInstance;
          webkitSpeechRecognition?: new () => SpeechRecInstance;
        };
        const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
        if (!SR) {
          reject(new Error("unsupported"));
          return;
        }
        const r = new SR();
        r.lang = "en-US";
        r.interimResults = true;
        r.continuous = false;
        let finalStr = "";
        recogRef.current = r;
        r.onresult = (e) => {
          let s = "";
          for (let i = 0; i < e.results.length; i++) {
            s += e.results[i][0].transcript;
            if (e.results[i].isFinal) finalStr = s;
          }
          onInterim?.(s);
        };
        r.onerror = (err) => {
          recogRef.current = null;
          reject(err);
        };
        r.onend = () => {
          recogRef.current = null;
          resolve(finalStr.trim());
        };
        try {
          r.start();
        } catch (err) {
          reject(err);
        }
      });
    },
    []
  );

  const handleAsk = useCallback(
    async (raw: string, opts?: { voice?: boolean }): Promise<string> => {
      const text = raw.trim();
      if (!text) return "";
      setMessages((prev) => [...prev, { role: "user", text }]);
      setThinking(true);

      let reply = localPortfolioBrain(text);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text }),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            reply?: string;
            source?: string;
          };
          if (data.reply && data.source === "gemini") {
            reply = { ...reply, text: data.reply };
          }
        }
      } catch {
        // Fallback smoothly to local brain
      }

      setThinking(false);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: reply.text, cards: reply.cards },
      ]);
      if (reply.sug) setSuggestions(reply.sug);

      if (opts?.voice || speakReplies) {
        if (opts?.voice) {
          setVoiceStatus("speaking");
          setVoiceCaption(reply.text.replace(/\*\*/g, ""));
        }
        await speakText(reply.text);
      }
      return reply.text;
    },
    [speakReplies, speakText]
  );

  const stopVoiceMode = useCallback(() => {
    voiceActiveRef.current = false;
    setVoiceMode(false);
    setVoiceStatus("idle");
    setVoiceCaption("");
    stopSpeech();
    try {
      recogRef.current?.abort();
    } catch {
      // ignore
    }
    recogRef.current = null;
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
  }, [stopSpeech]);

  const startVoiceMode = useCallback(async () => {
    setVoiceMode(true);
    voiceActiveRef.current = true;
    mutedRef.current = false;
    setMuted(false);
    stopSpeech();

    // Web Audio API Mic Level Orb (SafeX-style)
    let analyser: AnalyserNode | null = null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
    } catch {
      analyser = null;
    }

    const buf = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    let lv = 0;
    const animateOrb = () => {
      if (!voiceActiveRef.current) return;
      let target = 0.08;
      if (analyser && buf && !mutedRef.current) {
        analyser.getByteFrequencyData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i];
        target = Math.min(1, sum / buf.length / 55);
      }
      lv += (target - lv) * 0.25;
      orbRef.current?.style.setProperty("--lv", lv.toFixed(3));
      rafRef.current = requestAnimationFrame(animateOrb);
    };
    animateOrb();

    const greeting =
      "Hi! I'm Qasim's AI assistant. Ask me about his full-stack projects, skills, or how to book a call.";
    setVoiceStatus("speaking");
    setVoiceCaption(greeting);
    await speakText(greeting);

    while (voiceActiveRef.current) {
      if (mutedRef.current) {
        setVoiceStatus("muted");
        await new Promise((r) => setTimeout(r, 300));
        continue;
      }
      setVoiceStatus("listening");
      try {
        const heard = await listenOnce((interim) => setVoiceCaption(interim));
        if (!voiceActiveRef.current) break;
        if (!heard) continue;
        setVoiceCaption(heard);
        setVoiceStatus("thinking");
        await handleAsk(heard, { voice: true });
        if (/^(bye|goodbye|close|stop)\b/i.test(heard)) {
          stopVoiceMode();
          break;
        }
      } catch (err) {
        const e = err as { message?: string; error?: string };
        if (e?.message === "unsupported") {
          setVoiceStatus("idle");
          setVoiceCaption("Voice input needs Chrome, Edge, or Safari. You can still chat by text.");
          break;
        }
        if (e?.error === "not-allowed") {
          setVoiceStatus("idle");
          setVoiceCaption("Microphone access was blocked. Allow mic permission or switch to text chat.");
          break;
        }
        await new Promise((r) => setTimeout(r, 250));
      }
    }
  }, [handleAsk, listenOnce, speakText, stopSpeech, stopVoiceMode]);

  const handleDictate = async () => {
    if (dictating) {
      recogRef.current?.abort();
      setDictating(false);
      return;
    }
    setDictating(true);
    try {
      const said = await listenOnce((interim) => setInput(interim));
      setDictating(false);
      if (said) {
        setInput("");
        await handleAsk(said);
      }
    } catch {
      setDictating(false);
    }
  };

  const renderRichText = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="font-bold text-[var(--ink)]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );

  return (
    <>
      {/* Floating Launcher Button (SafeX-style) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Qasim AI Assistant"
          className="fixed bottom-5 right-5 z-[60] glass rounded-full pl-3.5 pr-4 py-2.5 flex items-center gap-3 hover:border-[var(--cyan)] transition-all hover:-translate-y-0.5 shadow-[0_12px_36px_rgba(79,70,229,0.32)]"
        >
          <span className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white flex items-center justify-center">
            <MessageCircle className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-[var(--bg)]" />
          </span>
          <span className="text-left leading-tight pr-1">
            <span className="block text-xs font-bold text-[var(--ink)]">Ask Qasim AI</span>
            <span className="block font-tech text-[10px] text-[var(--ink-muted)]">
              Chat or voice · instant
            </span>
          </span>
        </button>
      )}

      {/* Assistant Dialog */}
      {open && (
        <div
          role="dialog"
          aria-label="Qasim AI Portfolio Assistant"
          data-lenis-prevent
          className="fixed bottom-5 right-5 z-[75] w-[calc(100vw-2.5rem)] max-w-[395px] h-[540px] max-h-[82vh] glass rounded-2xl flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--outline)] bg-[var(--surface-low)]/90">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white font-tech text-xs font-bold flex items-center justify-center">
                AI
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-[var(--ink)]">Qasim AI</p>
                <p className="font-tech text-[10px] text-[#10B981]">
                  Portfolio assistant · online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setSpeakReplies((v) => !v);
                  if (speakReplies) stopSpeech();
                }}
                title="Read replies aloud"
                aria-label="Read replies aloud"
                className={`p-2 rounded-lg transition-colors ${
                  speakReplies
                    ? "bg-[#4F46E5] text-white"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {speakReplies ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={startVoiceMode}
                title="Start voice call"
                aria-label="Start voice call"
                className="p-2 rounded-lg text-[var(--cyan)] hover:bg-[var(--surface-high)] transition-colors"
              >
                <AudioLines className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setMessages([
                    {
                      role: "assistant",
                      text: `Conversation cleared. Ask me about Muhammad Qasim's projects, stack, experience, or availability!`,
                    },
                  ]);
                  setSuggestions(DEFAULT_SUGGESTIONS);
                }}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-2 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stopVoiceMode();
                  setOpen(false);
                }}
                aria-label="Close assistant"
                className="p-2 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Voice Call Overlay */}
          {voiceMode ? (
            <div className="flex-1 flex flex-col items-center justify-between p-6 text-center bg-gradient-to-b from-[#13121b] to-[#0b0a12] text-white">
              <div>
                <p className="font-bold text-base">Voice Call with Qasim AI</p>
                <p className="font-tech text-xs text-[#1FB5FF] mt-1 capitalize">
                  {voiceStatus}…
                </p>
              </div>
              <button
                ref={orbRef}
                type="button"
                onClick={() => {
                  if (voiceStatus === "speaking") stopSpeech();
                }}
                aria-label="Voice activity orb"
                className="voice-orb w-28 h-28 rounded-full bg-gradient-to-br from-[#4F46E5] via-[#1FB5FF] to-[#10B981] flex items-center justify-center"
              >
                <AudioLines className="w-10 h-10 text-white" />
              </button>
              <p className="text-xs text-white/80 min-h-[42px] max-w-xs line-clamp-3">
                {voiceCaption || "Speak naturally — ask about projects, tech stack, or booking."}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    mutedRef.current = !mutedRef.current;
                    setMuted(mutedRef.current);
                  }}
                  className="p-3 rounded-full border border-white/20 hover:border-[#1FB5FF]"
                  aria-label="Toggle mute"
                >
                  {muted ? <MicOff className="w-4 h-4 text-rose-400" /> : <Mic className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={stopVoiceMode}
                  className="p-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white"
                  aria-label="End voice call"
                >
                  <PhoneOff className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Chat Log */}
              <div
                ref={logRef}
                className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-sm"
                aria-live="polite"
              >
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex flex-col gap-2 ${
                      m.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed text-[13px] ${
                        m.role === "user"
                          ? "bg-[#4F46E5] text-white rounded-br-sm"
                          : "bg-[var(--surface-low)] border border-[var(--outline)] text-[var(--ink-muted)] rounded-bl-sm"
                      }`}
                    >
                      {renderRichText(m.text)}
                    </div>
                    {m.cards && m.cards.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {m.cards.map((c, ci) => {
                          if (c.type === "demo") {
                            return (
                              <button
                                key={ci}
                                type="button"
                                onClick={() => {
                                  setOpen(false);
                                  window.__open3DDemo?.();
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1FB5FF]/15 border border-[#1FB5FF]/40 text-xs font-semibold text-[var(--cyan)] hover:bg-[#1FB5FF]/25"
                              >
                                <Box className="w-3.5 h-3.5" />
                                Launch 3D Showcase
                              </button>
                            );
                          }
                          if (c.type === "cv") {
                            return (
                              <a
                                key={ci}
                                href={PROFILE.cvUrl}
                                download
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4F46E5]/15 border border-[#4F46E5]/40 text-xs font-semibold text-[var(--primary)]"
                              >
                                <Download className="w-3.5 h-3.5" />
                                Download CV (PDF)
                              </a>
                            );
                          }
                          if (c.type === "contact") {
                            return (
                              <button
                                key={ci}
                                type="button"
                                onClick={() => {
                                  setOpen(false);
                                  router.push("/contact");
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-semibold text-[#10B981]"
                              >
                                Book a Call / Contact →
                              </button>
                            );
                          }
                          return (
                            <button
                              key={ci}
                              type="button"
                              onClick={() => {
                                setOpen(false);
                                router.push("/projects");
                              }}
                              className="px-3 py-1.5 rounded-lg border border-[var(--outline)] bg-[var(--surface-low)] text-xs font-semibold text-[var(--ink)]"
                            >
                              Browse Case Studies →
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
                {thinking && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--surface-low)] border border-[var(--outline)] font-tech text-[11px] text-[var(--ink-muted)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-bounce [animation-delay:120ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-bounce [animation-delay:240ms]" />
                  </div>
                )}
              </div>

              {/* Suggestion Chips */}
              <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleAsk(s)}
                    className="shrink-0 px-2.5 py-1 rounded-full border border-[var(--outline)] bg-[var(--surface-low)] text-[11px] text-[var(--ink-muted)] hover:border-[var(--primary)] hover:text-[var(--ink)] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = input;
                  setInput("");
                  handleAsk(val);
                }}
                className="p-3 border-t border-[var(--outline)] flex items-center gap-2 bg-[var(--surface-low)]/75"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, stack, hiring…"
                  aria-label="Message Qasim AI"
                  className="flex-1 bg-[var(--surface)] border border-[var(--outline)] rounded-xl px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--primary)]"
                />
                <button
                  type="button"
                  onClick={handleDictate}
                  aria-label="Voice dictation"
                  className={`p-2 rounded-xl border transition-colors ${
                    dictating
                      ? "bg-rose-600 border-rose-500 text-white"
                      : "border-[var(--outline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="p-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 text-white transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
