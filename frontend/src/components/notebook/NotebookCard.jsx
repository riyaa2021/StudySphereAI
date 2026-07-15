function NotebookCard({
  notebook,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="
        bg-[#1A1A2E]
        border
        border-[#2A2A40]
        rounded-2xl
        p-5
        hover:border-purple-500
        transition
      "
    >
      <div
        className="
          flex
          justify-between
          items-start
        "
      >
        <div
          className="
            w-4
            h-4
            rounded-full
          "
          style={{
            background:
              notebook.color,
          }}
        />
      </div>

      <h3
        className="
          text-white
          text-lg
          font-semibold
          mt-4
        "
      >
        {notebook.title}
      </h3>

      <p
        className="
          text-zinc-400
          mt-2
          min-h-[48px]
        "
      >
        {notebook.description}
      </p>

      <div
        className="
          mt-6
          flex
          gap-2
        "
      >
        <button
          className="
            flex-1
            py-2
            rounded-lg
            bg-purple-600
            text-white
          "
        >
          Open
        </button>

        <button
          onClick={() =>
            onEdit(notebook)
          }
          className="
            px-4
            py-2
            rounded-lg
            bg-[#2A2A40]
            text-white
          "
        >
          Edit
        </button>

        <button
          onClick={() =>
            onDelete(
              notebook._id
            )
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
    </div>
  );
}

export default NotebookCard;