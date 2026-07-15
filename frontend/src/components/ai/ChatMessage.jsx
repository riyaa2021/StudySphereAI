function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[85%]
          rounded-xl
          px-4
          py-3
          whitespace-pre-wrap
          break-words
          ${
            isUser
              ? "bg-gradient-to-r from-sky-600 to-cyan-500 text-white"
              : "bg-[#0D2436] border border-[#1D4E72] text-zinc-200"
          }
        `}
      >
        {!isUser && (
          <div className="mb-2 text-xs uppercase tracking-wide text-sky-400">
            {message.type === "summary"
              ? "📄 Summary"
              : "🤖 AI"}
          </div>
        )}

        <p className="text-sm leading-6">
          {message.content}
        </p>
      </div>
    </div>
  );
}

export default ChatMessage;