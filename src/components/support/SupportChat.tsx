"use client";

import { Plus, Send, X } from "lucide-react";
import { useEffect, useId, useRef, useState, useTransition, type FormEvent } from "react";
import { CopyIconButton } from "@/components/ui/CopyIconButton";
import { sendSupportMessageAction, saveSupportChatAction } from "@/lib/actions/support";
import type { SupportChatBody } from "@/lib/backend";
import { TIMO_GREETED_KEY } from "@/lib/mascot";
import { SUPPORT_AGENT_NAME } from "@/lib/support";
import { TimoMascot } from "./TimoMascot";

interface ChatLine {
  id: number;
  role: "customer" | "agent" | "error";
  text: string;
}

/** The chat as it is saved: only the customer and the agent, in order. */
interface ChatState {
  agentConversationId: string | null;
  messages: SupportChatBody["messages"];
}

/** A beacon body is limited to about 64 KB; older messages are dropped to fit. */
const BEACON_LIMIT_BYTES = 60_000;

const EMPTY_CHAT: ChatState = { agentConversationId: null, messages: [] };

/** Starter prompts shown before the customer writes. Clicking one fills the input; nothing is sent. */
const SUGGESTIONS: { question: string; icon: string; tint: string; border: string }[] = [
  {
    question: "I'm a student. How do I understand a long video quickly?",
    icon: "🎓",
    tint: "bg-tint-lavender",
    border: "border-line-lavender",
  },
  {
    question: "I'm a developer. How do I get the key points from a technical talk?",
    icon: "💻",
    tint: "bg-mint",
    border: "border-line-mint",
  },
  {
    question: "I'm a content creator. How can I turn my videos into scripts and notes?",
    icon: "🎬",
    tint: "bg-tint-pink",
    border: "border-line-pink",
  },
  {
    question: "I'm a researcher. How can I review interviews and lectures faster?",
    icon: "🔬",
    tint: "bg-tint-yellow",
    border: "border-line-yellow",
  },
];

const BETA_NOTICE = "Chat support & AI Q&A is in Beta. Feel free to explore!";

/** The finished chat, if the customer wrote anything in it, and resets the chat. */
function takeChat(chat: { current: ChatState }): ChatState | null {
  const finished = chat.current;
  chat.current = { ...EMPTY_CHAT, messages: [] };
  return finished.messages.some((m) => m.role === "customer") ? finished : null;
}

/** Drops the oldest messages until the chat fits in a beacon. */
function fitForBeacon(chat: ChatState): ChatState {
  let messages = chat.messages;
  const size = (list: typeof messages) =>
    new Blob([JSON.stringify({ ...chat, messages: list })]).size;
  while (messages.length > 1 && size(messages) > BEACON_LIMIT_BYTES) {
    messages = messages.slice(1);
  }
  return { ...chat, messages };
}

interface SupportChatProps {
  /** False when the chat cannot answer. The input stays off then. */
  agentEnabled?: boolean;
  /** Demo mode (AGENT_MOCK=true): the header says so. Chats are still saved through the API. */
  demo?: boolean;
  /** The agent's opening message, shown before the customer writes anything. */
  openingMessage?: string;
}

/**
 * Floating support button and chat panel, shown on every page. The button shows
 * Timo the mascot: waving on the first visit, listening while the chat is open.
 *
 * The chat is kept on this page. Closing the panel only hides it; the chat is still
 * there when the panel opens again. The plus button saves the current chat and starts
 * an empty one. Leaving the website saves the open chat too. A new visit starts a new chat.
 */
export function SupportChat({
  agentEnabled = true,
  demo = false,
  openingMessage,
}: SupportChatProps) {
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [draft, setDraft] = useState("");
  const [isSending, startSending] = useTransition();
  // True while a finished chat is being saved by "New chat". The input waits, so nothing lands in the old chat.
  const [isSaving, setIsSaving] = useState(false);
  // The chat being written: what is shown and what is saved. Not rendered, so a ref.
  const chat = useRef<ChatState>({ ...EMPTY_CHAT, messages: [] });
  const nextLineId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelId = useId();

  // Keep the newest message in view.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [lines, isSending]);

  const addLine = (role: ChatLine["role"], text: string) => {
    nextLineId.current += 1;
    setLines((previous) => [...previous, { id: nextLineId.current, role, text }]);
  };

  /** Sends one customer message to the agent. The input is cleared by the caller, not here. */
  const sendText = (text: string) => {
    if (!agentEnabled || !text || isSending) return;
    addLine("customer", text);
    chat.current.messages.push({ role: "customer", content: text });
    startSending(async () => {
      const result = await sendSupportMessageAction(text, chat.current.agentConversationId ?? undefined);
      if (result.ok) {
        chat.current.agentConversationId = result.agentConversationId;
        chat.current.messages.push({ role: "agent", content: result.reply, sources: result.sources });
        addLine("agent", result.reply);
      } else {
        addLine("error", result.message);
      }
    });
  };

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    sendText(text);
  };

  // The first-visit greeting plays once per browser, then Timo goes back to idle.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(TIMO_GREETED_KEY) !== null) return;
      window.localStorage.setItem(TIMO_GREETED_KEY, "1");
    } catch {
      // Storage is unavailable (e.g. blocked): skip the greeting rather than break the widget.
      return;
    }
    // Set from timers, not directly in the effect, so the effect triggers no synchronous re-render.
    // No cleanup: the timers only update state, which is safe after unmount.
    window.setTimeout(() => setGreeting(true), 0);
    window.setTimeout(() => setGreeting(false), 3000);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // Leaving the website saves the open chat. sendBeacon goes to a route handler, which passes it on to the API.
  useEffect(() => {
    const saveOnLeave = () => {
      const finished = takeChat(chat);
      if (!finished) return;
      navigator.sendBeacon?.(
        "/api/support/save",
        new Blob([JSON.stringify(fitForBeacon(finished))], { type: "application/json" }),
      );
    };
    window.addEventListener("pagehide", saveOnLeave);
    return () => window.removeEventListener("pagehide", saveOnLeave);
  }, []);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  // Clears the chat only after the save succeeds. If it fails, the chat stays on screen and
  // goes back into the chat state, so "New chat" can be tried again.
  const startNewChat = async () => {
    const finished = takeChat(chat);
    setDraft("");
    if (!finished) {
      setLines([]);
      return;
    }
    setIsSaving(true);
    try {
      const problem = await saveSupportChatAction(finished);
      if (problem) {
        chat.current = finished;
        addLine("error", `${problem} Your chat is still here. Try New chat again.`);
        return;
      }
      setLines([]);
    } finally {
      setIsSaving(false);
    }
  };

  const hasCustomerMessage = lines.some((line) => line.role === "customer");

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-label="Support chat"
          className="flex h-[min(34rem,calc(100dvh-8rem))] w-80 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-card bg-white text-foreground shadow-lg ring-1 ring-black/5"
        >
          <header className="flex items-center justify-between gap-3 bg-brand px-4 py-3 text-brand-foreground">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 rounded-full bg-white p-0.5">
                <TimoMascot state="listening" size={40} alt="" className="size-10" />
              </span>
              <div className="flex min-w-0 flex-col">
                <h2 className="truncate font-bold">{SUPPORT_AGENT_NAME}</h2>
                <p className="truncate text-xs text-foreground/75">
                  {demo ? "AI Chat Assistant (demo)" : "AI Chat Assistant"}
                </p>
                {agentEnabled && (
                  <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-pill bg-white/70 px-2 py-0.5 text-xs font-medium">
                    <span aria-hidden className="size-1.5 rounded-full bg-pill-green" />
                    Online
                  </span>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => void startNewChat()}
                disabled={isSending || isSaving}
                aria-label="New chat"
                title="New chat"
                className="grid size-8 place-items-center rounded-input hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close support chat"
                className="grid size-8 place-items-center rounded-input hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-foreground"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
          </header>

          <div
            ref={logRef}
            aria-live="polite"
            className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 text-sm"
          >
            {openingMessage && <AgentBubble text={openingMessage} />}

            {agentEnabled && !hasCustomerMessage && (
              <div className="flex flex-wrap gap-2 pl-9">
                {SUGGESTIONS.map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => sendText(item.question)}
                    disabled={isSending || isSaving}
                    className={`rounded-card border px-3 py-2 text-left text-xs font-medium hover:brightness-95 focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${item.tint} ${item.border}`}
                  >
                    <span aria-hidden className="mr-1">{item.icon}</span>
                    {item.question}
                  </button>
                ))}
              </div>
            )}

            {lines.length === 0 && !openingMessage && (
              <p className="my-auto text-center text-muted">
                {agentEnabled
                  ? `Ask ${SUPPORT_AGENT_NAME} anything about TranscriptAI.`
                  : "Chat support will be available here soon."}
              </p>
            )}

            {lines.map((line) => {
              if (line.role === "customer") {
                return (
                  <p key={line.id} className="ml-auto max-w-[85%] rounded-card border border-brand bg-white px-3 py-2">
                    {line.text}
                  </p>
                );
              }
              if (line.role === "agent") {
                return <AgentBubble key={line.id} text={line.text} copyable />;
              }
              return (
                <p key={line.id} className="text-error">
                  {line.text}
                </p>
              );
            })}

            {isSending && <p className="text-muted">{SUPPORT_AGENT_NAME} is typing...</p>}

            <p className="rounded-card border border-line-yellow bg-tint-yellow px-3 py-2 text-xs text-foreground">
              {BETA_NOTICE}
            </p>
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={!agentEnabled || isSending || isSaving}
              placeholder={`Ask ${SUPPORT_AGENT_NAME} a question...`}
              aria-label="Type a message"
              maxLength={1000}
              className="h-10 min-w-0 flex-1 rounded-input border border-border bg-white px-3 text-sm placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!agentEnabled || isSending || isSaving || !draft.trim()}
              aria-label="Send message"
              className="grid size-10 shrink-0 place-items-center rounded-input bg-brand text-brand-foreground hover:bg-brand-strong hover:text-white focus-visible:outline-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send aria-hidden className="size-4" />
            </button>
          </form>
          <p className="pb-3 text-center text-xs text-muted">Powered by TranscriptAI • Ask anything</p>
        </section>
      )}

      <div className="flex items-end gap-3">
        {!open && (
          <p className="mb-3 hidden rounded-card bg-white px-3 py-2 text-sm font-medium text-foreground shadow-lg ring-1 ring-black/5 sm:block">
            Need help?
          </p>
        )}
        <button
          ref={buttonRef}
          type="button"
          onClick={() => {
            setOpen((value) => !value);
            setBouncing(true);
          }}
          onAnimationEnd={() => setBouncing(false)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close support chat" : `Chat with ${SUPPORT_AGENT_NAME}, customer support`}
          className="group relative grid size-16 place-items-center rounded-full bg-white shadow-[0_0_22px_6px_rgba(220,252,231,0.9)] ring-2 ring-mint transition-transform duration-200 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong sm:size-20"
        >
          {!open && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-accent/40 motion-safe:animate-ping"
            />
          )}
          <span className="relative grid place-items-center rounded-full">
            <TimoMascot
              state={open ? "listening" : greeting ? "welcome" : "idle"}
              size={72}
              alt=""
              className={`size-14 sm:size-[72px] ${bouncing ? "timo-bouncing" : ""}`}
            />
          </span>
        </button>
      </div>
    </div>
  );
}

/** An agent message with Timo's small avatar. `copyable` adds a copy button under it. */
function AgentBubble({ text, copyable = false }: { text: string; copyable?: boolean }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-1 shrink-0 rounded-full bg-white p-0.5 ring-1 ring-mint">
        <TimoMascot state="idle" size={24} alt="" className="size-6" />
      </span>
      <div className="flex max-w-[85%] flex-col gap-1">
        <p className="rounded-card bg-mint px-3 py-2">{text}</p>
        {copyable && (
          <div className="flex">
            <CopyIconButton text={text} label="Copy reply" />
          </div>
        )}
      </div>
    </div>
  );
}
