import { useEffect, useState } from "react";
import { toast } from "sonner";

import ChatHistory from "./ChatHistory";
import {
  summarizeNote,
  chatWithNote,
  getChatHistory,
} from "../../services/ai.service";

function AIPanel({ note }) {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");

  const [historyLoading, setHistoryLoading] = useState(false);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);

  const [loadingType, setLoadingType] = useState(null);

  useEffect(() => {
    if (!note) {
      setMessages([]);
      return;
    }

    // Only reload history when the selected note id changes
    loadHistory();
  }, [note?._id]);

  const loadHistory = async () => {
    try {
      setMessages([]);
      setHistoryLoading(true);
      setLoadingType("history");

      const historyData = await getChatHistory(note._id);

      const formattedMessages = historyData.flatMap((item) => [
        {
          id: `${item._id}-user`,
          role: "user",
          type: item.type,
          content: item.prompt,
        },
        {
          id: `${item._id}-assistant`,
          role: "assistant",
          type: item.type,
          content: item.response,
        },
      ]);

      setMessages(formattedMessages);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load AI history");
    } finally {
      setHistoryLoading(false);
      setLoadingType(null);
    }
  };

  const handleSummarize = async () => {
    if (!note || summaryLoading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      type: "summary",
      content: "Summarize this note",
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      setSummaryLoading(true);
      setLoadingType("summary");

      const summary = await summarizeNote(note._id);

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        type: "summary",
        content: summary,
      };

      setMessages((prev) => [...prev, aiMessage]);

      toast.success("Summary generated");
    } catch (err) {
      console.error(err);

      toast.error("Failed to generate summary");

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          type: "summary",
          content:
            "Sorry, I couldn't generate the summary.",
        },
      ]);
    } finally {
      setSummaryLoading(false);
      setLoadingType(null);
    }
  };

  const handleSend = async () => {
    if (!note) return;

    if (!question.trim()) return;

    if (chatLoading) return;

    const prompt = question.trim();

    const userMessage = {
      id: Date.now(),
      role: "user",
      type: "chat",
      content: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);

    setQuestion("");

    try {
      setChatLoading(true);
      setLoadingType("chat");

      const response = await chatWithNote(
        note._id,
        prompt
      );

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        type: "chat",
        content: response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);

      toast.error("AI request failed");

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          type: "chat",
          content:
            "Sorry, I couldn't answer your question.",
        },
      ]);
    } finally {
      setChatLoading(false);
      setLoadingType(null);
    }
  };

  if (!note) {
    return (
      <div className="flex h-full items-center justify-center px-6 text-center text-zinc-500">
        Select a note to start using AI.
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">

      {/* Header */}
      <div className="border-b border-[#2A2A40] p-4">
        <h2 className="text-lg font-semibold text-white">
          AI Assistant
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Summarize notes or ask questions.
        </p>
      </div>

      {/* Summary Button */}
      <div className="border-b border-[#2A2A40] p-4">
        <button
          onClick={handleSummarize}
          disabled={summaryLoading}
          className="
            w-full
            rounded-lg
            bg-gradient-to-r
            from-sky-600
            to-cyan-500
            px-4
            py-2
            text-white
            transition
            hover:opacity-90
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loadingType === "summary"
            ? "Generating..."
            : "Generate Summary"}
        </button>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-hidden">
        {historyLoading ? (
          <div className="flex h-full items-center justify-center text-zinc-400">
            Loading AI History...
          </div>
        ) : (
          <ChatHistory
            messages={messages}
            loading={chatLoading}
          />
        )}
      </div>

      {/* Input */}
      <div className="border-t border-[#1D4E72] p-4">
        <div className="flex gap-2">
          <textarea
            rows={2}
            value={question}
            disabled={chatLoading}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey
              ) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask AI anything..."
            className="
              flex-1
              resize-none
              rounded-lg
              border
              border-[#1D4E72]
              bg-[#0B2233]
              px-4
              py-2
              text-white
              outline-none
              focus:border-sky-500
            "
          />

          <button
            onClick={handleSend}
            disabled={
              chatLoading ||
              !question.trim()
            }
            className="
              rounded-lg
              bg-gradient-to-r
              from-sky-600
              to-cyan-500
              px-5
              text-white
              transition
              hover:opacity-90
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {loadingType === "chat"
              ? "Sending..."
              : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIPanel;