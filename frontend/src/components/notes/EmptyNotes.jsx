function EmptyNotes() {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-center
        h-60
        text-center
      "
    >
      <div className="text-5xl">
        📒
      </div>

      <h2
        className="
          text-white
          mt-4
          text-lg
          font-semibold
        "
      >
        No Notes Yet
      </h2>

      <p
        className="
          text-zinc-400
          mt-2
          text-sm
        "
      >
        Create your first note.
      </p>
    </div>
  );
}

export default EmptyNotes;