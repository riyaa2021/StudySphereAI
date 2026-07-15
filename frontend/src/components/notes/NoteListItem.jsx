function NoteListItem({
  note,
  isSelected,
  onClick,
}) {
  return (
    <button
      onClick={() => onClick(note)}
      className={`
        w-full
        text-left
        p-4
        rounded-xl
        transition
        mb-2

        ${
          isSelected
            ? "bg-purple-600"
            : "bg-[#1A1A2E] hover:bg-[#25253A]"
        }
      `}
    >
      <div className="flex justify-between items-center">

        <h3
          className="
            text-white
            font-medium
            truncate
          "
        >
          {note.title || "Untitled"}
        </h3>

        {note.isPinned && (
          <span className="text-yellow-400">
            📌
          </span>
        )}

      </div>

     <p className="text-xs text-zinc-500 mt-1">
        {new Date(note.updatedAt).toLocaleDateString()}
     </p>

     <p className="text-zinc-400 text-sm mt-2 line-clamp-2">
        {note.content || "No content"}
     </p>
    </button>
  );
}

export default NoteListItem;