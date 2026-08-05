import React from "react";
import { useNavigate } from "react-router-dom";

import {Navigate} from "react-router-dom";
export default function NotebookCard({
  notebook,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();
  return (
    <div
      className="
        bg-[#0D2436]
        border
        border-[#1D4E72]
        rounded-2xl
        p-5
        hover:border-sky-500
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
            bg-sky-600
            text-white
          "
          onClick={() =>
        navigate(`/notebooks/${notebook._id}`)
    }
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
          onClick={() => onDelete(notebook._id)}
          className="px-3 py-1.5 rounded-md bg-teal-500 hover:bg-teal-600 text-white text-sm transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

