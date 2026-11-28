"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Send, Sparkles } from "lucide-react";

const modes = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "fun", label: "Fun" },
  { value: "story", label: "Story" },
];

export default function BearChat({ setIsAnswering }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [mode, setMode] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading, error]);

  async function askBear() {
    const userMessage = input;

    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);

    setInput("");
    setLoading(true);
    setIsAnswering(true);
    setError(null);

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_BEAR_AI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userMessage,
          mode,
        }),
      });

      if (res.status === 429) {
        setError("BearAI is out of breath!🐻");
        setLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error("Something went wrong.");
      }

      const data = await res.json();

      if (!data.answer) {
        throw new Error("BearAi returned an empty response.");
      }

      setMessages((prev) => [...prev, { role: "bear", text: data.answer }]);

      setInput("");
    } catch {
      setError("This went totally wrong. Try one more time.");
    } finally {
      setLoading(false);
      setIsAnswering(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    askBear();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askBear();
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="bear-mode"
          className="text-xs font-medium text-neutral-500"
        >
          Convertion style
        </label>

        <select
          id="bear-mode"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          disabled={loading}
          className="
           cursor-pointer rounded-lg
            border border-neutral-800
            bg-neutral-900
            px-3 py-1.5
            text-xs text-neutral-300
            outline-none
            transition-colors
            hover:border-neutral-700
            focus-visible:border-amber-500/50
            disabled:cursor-not-allowed
            disabled:opacity-50
        "
        >
          {modes.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <section
        aria-label="BearAi conversation"
        className="
            flex h-64 flex-col gap-3
            overflow-y-auto overscroll-contain
            rounded-xl
          bg-neutral-950/30
            p-3
            text-sm
          "
      >
        {messages.length === 0 && !loading && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-16 w-16 items-center justify-center">
              <Image
                src="/BearAI/beariicon.png"
                alt="BearAI mascot"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>

            <p className="text-sm font-medium text-neutral-300">
              Welcome to BearAI
            </p>

            <p className="mt-1 max-w-52 text-xs leading-relaxed text-neutral-500">
              Ask me anything. I'm ready when your are.
            </p>
          </div>
        )}

        {messages.map((message, index) => {
          const isBear = message.role === "bear";

          return (
            <div
              key={`${message.role}-${index}`}
              className={`flex items-end gap-2 ${
                isBear ? "justify-start" : "justify-end"
              }`}
            >
              {isBear && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center">
                  <Image
                    src="/BearAI/beariicon.png"
                    alt="BearAI"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
              )}

              <div
                className={`
                  max-w-[85%] rounded-2xl px-3 py-2
                  leading-relaxed whitespace-pre-wrap wrap-break-word
                  ${
                    isBear
                      ? "rounded-bl-md border border-neutral-800 bg-neutral-900 text-neutral-200"
                      : "rounded-br-md bg-amber-500 text-neutral-950"
                  }
              `}
              >
                {message.text}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-end gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center">
              <Image
                src="/BearAI/beariicon.png"
                alt="BearAI"
                width={28}
                height={28}
                className="object-contain animate-pulse"
              />
            </div>

            <div
              className="
              flex items-center gap-1.5
                rounded-2xl rounded-bl-md
                border border-neutral-800
                bg-neutral-900
                px-4 py-3
              "
            >
              <span className="text-xs text-neutral-500">
                BearAi is thinking
              </span>

              <span className="flex gap-1">
                <span className="h-1 w-1 animate-bounce rounded-full bg-amber-400 [animation-delay:-0.3s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-amber-400 [animation-delay:-0.15s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-amber-400" />
              </span>
            </div>
          </div>
        )}

        {error && (
          <div
            className="
              rounded-lg border border-red-500/10
              bg-red-500/5 px-3 py-2
              text-xs text-red-400
          "
          >
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </section>

      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div
          className="
            flex flex-1 items-center
            rounded-xl border border-neutral-800
            bg-neutral-900
            transition-all duration-200
            focus-within:border-amber-500/40
            focus-within:ring-2
            focus-within:ring-amber-500/10
          "
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            rows={1}
            placeholder="Ask Bear something..."
            aria-label="Message BearAI"
            className="
              min-h-11 max-h-28 flex-1
              resize-none bg-transparent
              px-3 py-3
              text-sm text-neutral-100
              placeholder:text-neutral-600
              outline-none
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          />
        </div>

        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            bg-amber-500
            text-neutral-950
            shadow-lg shadow-amber-500/5
            transition-all duration-200
            hover:bg-amber-400
            hover:shadow-amber-500/10
            active:scale-95
            disabled:cursor-not-allowed
            disabled:bg-neutral-800
            disabled:text-neutral-500
            disabled:shadow-none
          "
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      <p className="flex items-center justify-center gap-1 text-[10px] text-neutral-600">
        <Sparkles className="h-3 w-3" />
        BearAI can make mistakes. Check important information.
      </p>
    </section>
  );
}
