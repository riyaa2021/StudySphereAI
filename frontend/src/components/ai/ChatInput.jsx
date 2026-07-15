import { useState } from "react";

function ChatInput({ onSend }) {
  const [message, setMessage] =
    useState("");

  const handleSubmit = () => {
    if (!message.trim()) return;

    onSend(message.trim());

    setMessage("");
  };

  return (
    <div className="border-t border-[#2A2A40] p-4">

      <div className="flex gap-3">

        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
          placeholder="Ask AI about this note..."
          className="
            flex-1
            rounded-xl
            border
            border-[#2A2A40]
            bg-[#1A1A2E]
            px-4
            py-3
            text-white
            outline-none
          "
        />

        <button
          onClick={handleSubmit}
          className="
            rounded-xl
            bg-gradient-to-r
            from-sky-600
            to-cyan-500
            px-5
            text-white
          "
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatInput;