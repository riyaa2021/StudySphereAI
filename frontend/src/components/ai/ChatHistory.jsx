import { useEffect, useRef } from "react";

import ChatMessage from "./ChatMessage";

function ChatHistory({
  messages,
  loading,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  if (
    messages.length === 0 &&
    !loading
  ) {
    return (
      <div className="flex h-full items-center justify-center text-center text-zinc-500">
        <div>
          <p className="text-lg">
            No AI conversations yet
          </p>

          <p className="mt-2 text-sm">
            Generate a summary or ask
            your first question.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 overflow-y-auto px-4 py-4 h-full">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
        />
      ))}

      {loading && (
        <div className="flex justify-start">
          <div className="rounded-xl border border-[#2A2A40] bg-[#1A1A2E] px-4 py-3 text-sm text-zinc-400">
            🤖 AI is thinking...
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatHistory;