import SearchBar from "./SearchBar";
import NoteListItem from "./NoteListItem";
import EmptyNotes from "./EmptyNotes";

function NotesSidebar({
  notebook,
  notes,
  selectedNote,
  searchQuery,
  onSearchChange,
  onSelectNote,
  onCreateNote,
}) {
  const pinnedNotes = notes.filter(
    (note) => note.isPinned
  );

  const otherNotes = notes.filter(
    (note) => !note.isPinned
  );

  return (
    <div className="h-full flex flex-col">

      <div className="p-5 border-b border-[#2A2A40]">

        <h1
          className="
            text-white
            text-2xl
            font-bold
          "
        >
          {notebook?.title}
        </h1>

        <p className="text-zinc-400 mt-1">
          {notes.length} Notes
        </p>

      </div>

      <div className="p-5">

        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
        />

        <button
          onClick={onCreateNote}
          className="
            w-full
            py-3
            rounded-xl
            bg-gradient-to-r
            from-purple-600
            to-pink-500
            text-white
            font-medium
          "
        >
          + New Note
        </button>

      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-5">

        {notes.length === 0 && (
          <EmptyNotes />
        )}

        {pinnedNotes.length > 0 && (
          <>
            <h3
              className="
                text-zinc-400
                text-sm
                uppercase
                mb-3
              "
            >
              Pinned
            </h3>

            {pinnedNotes.map((note) => (
              <NoteListItem
                key={note._id}
                note={note}
                isSelected={
                  selectedNote?._id === note._id
                }
                onClick={onSelectNote}
              />
            ))}
          </>
        )}

        {otherNotes.length > 0 && (
          <>
            <h3
              className="
                text-zinc-400
                text-sm
                uppercase
                mt-6
                mb-3
              "
            >
              All Notes
            </h3>

            {otherNotes.map((note) => (
              <NoteListItem
                key={note._id}
                note={note}
                isSelected={
                  selectedNote?._id === note._id
                }
                onClick={onSelectNote}
              />
            ))}
          </>
        )}

      </div>

    </div>
  );
}

export default NotesSidebar;