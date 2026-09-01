import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { role: "bot" | "user"; text: string };

function replyFor(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) {
    return "All prices are firm and reflect current private-market valuations for museum-grade pieces. Figures are listed on each card. Payment terms are arranged confidentially.";
  }
  if (lower.includes("view") || lower.includes("see") || lower.includes("visit")) {
    return "Private viewings are by appointment in secure locations. Share a city or preferred dates and we will coordinate discreetly.";
  }
  if (lower.includes("provenance") || lower.includes("history") || lower.includes("origin")) {
    return "Every specimen ships with documented provenance, collection history where available, and an authenticity guarantee. Full packets follow a serious inquiry.";
  }
  if (lower.includes("bulk") || lower.includes("wholesale") || lower.includes("lot")) {
    return "Stop Shop does not offer bulk or wholesale material. We exist for high-dollar, singular specimens. Field tools live in the sister app, RockHound-Go.";
  }
  if (lower.includes("go") || lower.includes("sister") || lower.includes("rockhound-go")) {
    return "RockHound-Go is the field companion for discovery and everyday collecting. Stop Shop is the vault for pieces that stop you in your tracks.";
  }
  if (lower.includes("cart") || lower.includes("bag") || lower.includes("checkout") || lower.includes("buy") || lower.includes("purchase")) {
    return "Open the bag, then Secure checkout. Review, identity, insured shipping, then wire or a 10% on-device card hold. Card numbers are tokenized in the browser and never stored.";
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hello. How may I assist you with the collection today?";
  }
  return "Thank you. A specialist follows up within 24 hours on serious inquiries. Ask about a specimen, locality, or a private viewing anytime.";
}

export function AssistantPanel({
  open,
  onOpenChange,
  seed,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  seed: string | null;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "Welcome to RockHound-Stop Shop. Ask about any specimen, provenance, or a private viewing.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const seeded = useRef<string | null>(null);

  useEffect(() => {
    if (!seed || seeded.current === seed) return;
    seeded.current = seed;
    setMessages((prev) => [
      ...prev,
      {
        role: "bot",
        text: `You are inquiring about the ${seed}. This is a high-dollar, one-of-a-kind piece from the vault. Provenance, comparables, or a private viewing?`,
      },
    ]);
  }, [seed]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function send() {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: replyFor(text) }]);
    }, 450);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open assistant"
        onClick={() => onOpenChange(!open)}
        className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-border bg-elevated text-accent shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.98]"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
      </button>

      <div
        className={cn(
          "fixed bottom-24 right-5 z-40 flex w-[min(340px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-border bg-elevated shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-opacity duration-200",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        role="dialog"
        aria-label="Stop Shop assistant"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <p className="font-display text-lg text-fg">Stop Shop Assistant</p>
            <p className="text-xs tracking-wide text-moss">Help at will</p>
          </div>
          <button
            type="button"
            aria-label="Close assistant"
            onClick={() => onOpenChange(false)}
            className="flex size-11 items-center justify-center text-muted hover:text-fg"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex max-h-64 flex-col gap-2 overflow-y-auto p-3">
          {messages.map((m, i) => (
            <div
              key={`${m.role}-${i}`}
              className={cn(
                "max-w-[85%] rounded-md px-3 py-2 text-sm leading-relaxed",
                m.role === "bot"
                  ? "self-start bg-surface text-fg"
                  : "self-end bg-accent/15 text-fg",
              )}
            >
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form
          className="flex gap-2 border-t border-border p-3"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about a specimen"
            className="h-11 min-w-0 flex-1 rounded-sm border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-accent"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-fg"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </>
  );
}
