function NoteEditor({
  note,
  saveStatus,
  onFieldChange,
  onDeleteNote,
  onTogglePin,
}) {
  if (!note) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-6">
            📝
          </div>

          <h2 className="text-2xl font-semibold text-white">
            No Note Selected
          </h2>

          <p className="text-zinc-400 mt-3">
            Select a note from the sidebar or
            create one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">

      <div className="max-w-5xl mx-auto p-10">

        {/* Toolbar */}

        <div className="flex justify-between items-center mb-8">

          <div className="flex gap-3">

            <button
              onClick={() =>
                onTogglePin(note)
              }
              className="
                px-4
                py-2
                rounded-lg
                bg-[#1A1A2E]
                border
                border-[#2A2A40]
                text-white
              "
            >
              {note.isPinned
                ? "📌 Pinned"
                : "📍 Pin"}
            </button>

            <button
              onClick={() =>
                onDeleteNote(note)
              }
              className="
                px-4
                py-2
                rounded-lg
                bg-red-500
                text-white
              "
            >
              Delete
            </button>

          </div>

          <span className="text-zinc-400 text-sm">
            {saveStatus}
          </span>

        </div>

        {/* Title */}

        <input
          value={note.title}
          onChange={(e) =>
            onFieldChange(
              "title",
              e.target.value
            )
          }
          placeholder="Untitled"
          className="
            w-full
            bg-transparent
            text-5xl
            font-bold
            text-white
            outline-none
            mb-8
          "
        />

        {/* Tags */}

        <input
          value={note.tags.join(", ")}
          onChange={(e) =>
            onFieldChange(
              "tags",
              e.target.value
            )
          }
          placeholder="Tags"
          className="
            w-full
            mb-8
            px-4
            py-3
            rounded-xl
            bg-[#1A1A2E]
            text-white
          "
        />

        {/* Content */}

        <textarea
          value={note.content}
          onChange={(e) =>
            onFieldChange(
              "content",
              e.target.value
            )
          }
          placeholder="Start writing..."
          className="
            w-full
            min-h-[60vh]
            bg-transparent
            text-zinc-200
            resize-none
            outline-none
          "
        />

      </div>

    </div>
  );
}

export default NoteEditor;