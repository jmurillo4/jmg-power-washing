"use client";

import { useEffect, useRef, useState, FormEvent, type ReactNode } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { quoteRequestSchema } from "@/lib/quote-schema";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  RATE_LIMITED_MESSAGE,
  SERVICE_OPTIONS,
} from "@/lib/site";

// A scripted, chat-styled version of the estimate form. Each answer is
// checked against the same schema /api/quote-request uses.

type Field = "name" | "phone" | "email" | "address" | "service" | "timing" | "notes";
type Answers = Partial<Record<Field, string>>;

type Step = {
  field: Field;
  ask: (a: Answers) => string;
  retry?: string;
  choices?: readonly string[];
  optional?: boolean;
  inputType?: "text" | "tel" | "email";
};

const TIMING_OPTIONS = ["This week", "Next week", "Flexible"];

const STEPS: Step[] = [
  {
    field: "name",
    ask: () => "First, what's your name?",
    retry: "Sorry, I didn't catch that. What name should we put on the estimate?",
  },
  {
    field: "phone",
    ask: (a) => `Nice to meet you, ${a.name}! What's the best phone number to reach you?`,
    retry: "Hmm, that doesn't look like a phone number. Could you double-check it? Something like 540-555-1234 works.",
    inputType: "tel",
  },
  {
    field: "email",
    ask: () => "What's your email? This one's optional, so feel free to skip it.",
    retry: "That email doesn't look quite right. Mind trying again, or skip it?",
    optional: true,
    inputType: "email",
  },
  {
    field: "address",
    ask: () => "What's the property address? Street and town is perfect.",
    retry: "Could you give me a bit more of the address? Street and town helps us plan the visit.",
  },
  {
    field: "service",
    ask: () => "What would you like cleaned?",
    choices: SERVICE_OPTIONS,
  },
  {
    field: "timing",
    ask: () => "When would you like the work done?",
    choices: TIMING_OPTIONS,
  },
  {
    field: "notes",
    ask: () =>
      "Anything else we should know? Approximate size, problem areas, best time to call. This is optional too.",
    retry: "That's a little long for a note. Could you shorten it a bit?",
    optional: true,
  },
];

const GREETING =
  "Hi! I can set up your free estimate in about a minute. I'll ask a few quick questions.";
const TYPING_DELAY_MS = 600;

type Stage = number | "summary" | "sending" | "done" | "error";
type Message = { from: "bot" | "user"; text: string };

// Typing one of these into an optional question counts as skipping it.
const SKIP_WORDS = ["skip", "no", "none", "n/a", "na", "nope"];

// Returns the value to store (normalized, e.g. phone -> "(540) 555-1234"),
// "" for a skipped optional answer, or null if the answer isn't valid.
function validate(step: Step, value: string): string | null {
  if (step.optional && (!value || SKIP_WORDS.includes(value.toLowerCase()))) {
    return "";
  }
  if (step.field === "timing") return TIMING_OPTIONS.includes(value) ? value : null;
  const parsed = quoteRequestSchema.shape[step.field].safeParse(value);
  return parsed.success ? (parsed.data ?? "") : null;
}

// Lifts the panel above the on-screen keyboard. iOS Safari keeps fixed
// elements anchored to the layout viewport, which the keyboard covers, so
// measure how much of it the visual viewport has lost at the bottom.
function useKeyboardInset(active: boolean) {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const update = () =>
      setInset(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [active]);
  // Small differences are browser chrome, not a keyboard.
  return active && inset > 80 ? inset : 0;
}

function toPayload(a: Answers, website: string) {
  const notes = [a.timing && `Preferred timing: ${a.timing}`, a.notes]
    .filter(Boolean)
    .join("\n");
  return {
    name: a.name,
    phone: a.phone,
    email: a.email,
    address: a.address,
    service: a.service,
    notes,
    website,
  };
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [stage, setStage] = useState<Stage>(0);
  const [typing, setTyping] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  // Set synchronously so a double tap can't send the request twice.
  const sendingRef = useRef(false);
  const keyboardInset = useKeyboardInset(open);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, typing, stage]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Shows each bot line after a short typing pause, then moves to `next`.
  function botSay(lines: string[], next: Stage) {
    setTyping(true);
    lines.forEach((text, i) => {
      timers.current.push(
        setTimeout(() => {
          setMessages((m) => [...m, { from: "bot", text }]);
          if (i === lines.length - 1) {
            setTyping(false);
            setStage(next);
          }
        }, TYPING_DELAY_MS * (i + 1))
      );
    });
  }

  function start() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    sendingRef.current = false;
    setMessages([]);
    setAnswers({});
    setStage(0);
    botSay([GREETING, STEPS[0].ask({})], 0);
  }

  function toggle() {
    // Reopening keeps an unfinished conversation, but a submitted one
    // starts fresh.
    if (!open && (messages.length === 0 || stage === "done")) start();
    setOpen((v) => !v);
  }

  function answer(raw: string) {
    if (typeof stage !== "number" || typing) return;
    const step = STEPS[stage];
    const value = raw.trim();
    const saved = validate(step, value);
    setMessages((m) => [...m, { from: "user", text: saved === "" ? "Skip" : value }]);

    if (saved === null) {
      botSay([step.retry ?? "Please pick one of the options."], stage);
      return;
    }

    const next = { ...answers, [step.field]: saved };
    setAnswers(next);
    if (stage + 1 < STEPS.length) {
      botSay([STEPS[stage + 1].ask(next)], stage + 1);
    } else {
      botSay(["Here's what I've got:", summarize(next)], "summary");
    }
  }

  function handleText(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const value = String(new FormData(form).get("answer") ?? "");
    if (!value.trim() && !(typeof stage === "number" && STEPS[stage].optional)) return;
    form.reset();
    answer(value);
  }

  async function submit(label: string) {
    if (sendingRef.current || stage === "sending" || stage === "done") return;
    sendingRef.current = true;
    setMessages((m) => [...m, { from: "user", text: label }]);
    setStage("sending");
    try {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toPayload(answers, honeypotRef.current?.value ?? "")),
      });
      if (!res.ok) {
        if (res.status === 429) throw new Error(RATE_LIMITED_MESSAGE);
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Please try again, or call us at ${PHONE_DISPLAY}.`);
      }
      botSay(
        [
          `Thanks, ${answers.name}! Your request is in. We'll follow up with your free estimate, usually within a day.`,
          `Need it sooner? Call us at ${PHONE_DISPLAY}.`,
        ],
        "done"
      );
    } catch (err) {
      // A TypeError is a network failure; its message isn't for customers.
      const reason =
        err instanceof Error && !(err instanceof TypeError)
          ? err.message
          : `Please check your connection and try again, or call us at ${PHONE_DISPLAY}.`;
      botSay([`Sorry, that didn't go through. ${reason}`], "error");
    } finally {
      sendingRef.current = false;
    }
  }

  const step = typeof stage === "number" ? STEPS[stage] : null;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Free estimate chat"
          className="fixed bottom-24 right-4 z-50 flex h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-sm border border-mist bg-white shadow-2xl sm:right-5"
          style={
            keyboardInset
              ? {
                  bottom: keyboardInset + 8,
                  height: `min(34rem, ${window.innerHeight - keyboardInset - 16}px)`,
                }
              : undefined
          }
        >
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-white">
            <div>
              <p className="font-display text-lg font-extrabold leading-tight">
                JMG <span className="spray-gradient-text">Free Estimate</span>
              </p>
              <p className="text-xs text-white/60">Takes about a minute</p>
            </div>
            <a
              href={PHONE_HREF}
              className="-mr-2 flex min-h-11 items-center gap-1.5 px-2 text-xs font-medium text-white/80 hover:text-cyan transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-mist/40 px-4 py-4 text-sm"
          >
            {messages.map((m, i) => (
              <Bubble key={i} from={m.from}>
                {m.text}
              </Bubble>
            ))}
            {typing && (
              <div className="flex w-fit gap-1 rounded-sm bg-white px-3 py-3 shadow-sm" aria-label="Typing">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-concrete"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-mist bg-white p-3">
            {/* Honeypot: hidden from people, so only bots fill it in. */}
            <input
              ref={honeypotRef}
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px"
            />

            {!typing && step?.choices && (
              <div className="flex flex-wrap gap-2">
                {step.choices.map((c) => (
                  <ChoiceButton key={c} onClick={() => answer(c)}>
                    {c}
                  </ChoiceButton>
                ))}
              </div>
            )}

            {!typing && step && !step.choices && (
              <form onSubmit={handleText} className="flex gap-2">
                <label htmlFor="chat-answer" className="sr-only">
                  Your answer
                </label>
                <input
                  key={stage}
                  id="chat-answer"
                  name="answer"
                  type={step.inputType ?? "text"}
                  autoFocus
                  autoComplete="off"
                  maxLength={2000}
                  placeholder="Type your answer..."
                  inputMode={step.inputType === "tel" ? "tel" : undefined}
                  enterKeyHint="send"
                  className="min-h-11 min-w-0 flex-1 rounded-sm border border-mist bg-mist/40 px-3 py-2 text-base text-ink outline-none focus:border-water focus:bg-white sm:text-sm"
                />
                {step.optional && (
                  <button
                    type="button"
                    onClick={() => answer("")}
                    className="min-h-11 rounded-sm border border-mist px-3 text-sm font-medium text-concrete hover:bg-mist transition-colors"
                  >
                    Skip
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Send"
                  className="spray-gradient flex min-h-11 min-w-11 items-center justify-center rounded-sm px-3 text-white hover:opacity-90 transition-opacity"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            {!typing && (stage === "summary" || stage === "error" || stage === "sending") && (
              <div className="flex gap-2">
                <ChoiceButton
                  primary
                  disabled={stage === "sending"}
                  onClick={() => submit(stage === "error" ? "Try again" : "Looks good")}
                >
                  {stage === "sending"
                    ? "Sending..."
                    : stage === "error"
                      ? "Try again"
                      : "Looks good"}
                </ChoiceButton>
                <ChoiceButton disabled={stage === "sending"} onClick={start}>
                  Start over
                </ChoiceButton>
              </div>
            )}

            {!typing && stage === "done" && (
              <a
                href={PHONE_HREF}
                className="spray-gradient flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                <Phone className="h-4 w-4" />
                Call {PHONE_DISPLAY}
              </a>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close chat" : "Get a free estimate"}
        aria-expanded={open}
        className="spray-gradient fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg shadow-cyan/30 hover:opacity-90 transition-opacity sm:right-5"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}

function summarize(a: Answers) {
  return [
    `Name: ${a.name}`,
    `Phone: ${a.phone}`,
    a.email && `Email: ${a.email}`,
    `Address: ${a.address}`,
    `Service: ${a.service}`,
    `Timing: ${a.timing}`,
    a.notes && `Notes: ${a.notes}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function Bubble({ from, children }: { from: Message["from"]; children: ReactNode }) {
  const isUser = from === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-sm px-3 py-2 leading-relaxed ${
          isUser ? "spray-gradient text-white" : "bg-white text-ink shadow-sm"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function ChoiceButton({
  onClick,
  primary,
  disabled,
  children,
}: {
  onClick: () => void;
  primary?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 rounded-sm px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
        primary
          ? "spray-gradient text-white hover:opacity-90"
          : "border border-water/40 text-water hover:bg-mist"
      }`}
    >
      {children}
    </button>
  );
}
