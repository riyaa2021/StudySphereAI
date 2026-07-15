function SummaryCard({
  onSummarize,
}) {
  return (
    <div className="rounded-xl border border-[#2A2A40] bg-[#1A1A2E] p-5">

      <h3 className="text-lg font-semibold text-white">
        Summarize Note
      </h3>

      <p className="mt-2 text-sm text-zinc-400">
        Generate a concise summary of the currently selected note.
      </p>

      <button
        onClick={onSummarize}
        className="
          mt-5
          w-full
          rounded-lg
          bg-gradient-to-r
          from-sky-600
          to-cyan-500
          px-4
          py-3
          font-medium
          text-white
          transition
          hover:opacity-90
        "
      >
        Generate Summary
      </button>

    </div>
  );
}

export default SummaryCard;