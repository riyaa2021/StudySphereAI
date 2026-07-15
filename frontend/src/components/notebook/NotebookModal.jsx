import { useEffect, useState } from "react";

import Input from "../common/Input";
import Button from "../common/Button";

import {
  createNotebook,
  updateNotebook,
} from "../../services/notebook.service";

const COLORS = [
  "#6366F1",
  "#EC4899",
  "#A855F7",
  "#14B8A6",
];

const INITIAL_FORM = {
  title: "",
  description: "",
  color: COLORS[0],
};

function NotebookModal({
  isOpen,
  onClose,
  onSuccess,
  notebook,
}) {
  const [formData, setFormData] =
    useState(INITIAL_FORM);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (notebook) {
      setFormData({
        title: notebook.title,
        description:
          notebook.description || "",
        color: notebook.color,
      });
    } else {
      setFormData(INITIAL_FORM);
    }

    setError("");
  }, [isOpen, notebook]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleClose = () => {
    setFormData(INITIAL_FORM);
    setError("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      if (notebook) {
        await updateNotebook(
          notebook._id,
          formData
        );
      } else {
        await createNotebook(
          formData
        );
      }

      handleClose();
      onSuccess();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to ${
            notebook
              ? "update"
              : "create"
          } notebook`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="
        fixed
        inset-0
        bg-black/60
        flex
        items-center
        justify-center
        z-50
      "
    >
      <div
        onClick={(e) =>
          e.stopPropagation()
        }
        className="
          w-full
          max-w-lg
          bg-[#1A1A2E]
          border
          border-[#2A2A40]
          rounded-3xl
          p-6
        "
      >
        <h2
          className="
            text-2xl
            font-bold
            text-white
            mb-6
          "
        >
          {notebook
            ? "Edit Notebook"
            : "Create Notebook"}
        </h2>

        {error && (
          <div
            className="
              mb-4
              bg-red-500/10
              border
              border-red-500/30
              text-red-400
              p-3
              rounded-xl
            "
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
        >
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="DSA Notes"
          />

          <div className="mb-4">
            <label
              className="
                block
                mb-2
                text-zinc-300
              "
            >
              Description
            </label>

            <textarea
              name="description"
              value={
                formData.description
              }
              onChange={handleChange}
              rows={4}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-[#121220]
                border
                border-[#2A2A40]
                text-white
                outline-none
                resize-none
                focus:border-purple-500
              "
            />
          </div>

          <div className="mb-6">
            <label
              className="
                block
                mb-3
                text-zinc-300
              "
            >
              Color
            </label>

            <div
              className="
                flex
                gap-3
              "
            >
              {COLORS.map(
                (color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() =>
                      setFormData(
                        (prev) => ({
                          ...prev,
                          color,
                        })
                      )
                    }
                    className={`
                      w-10
                      h-10
                      rounded-full
                      border-4
                      transition
                      ${
                        formData.color ===
                        color
                          ? "border-white scale-110"
                          : "border-transparent"
                      }
                    `}
                    style={{
                      background:
                        color,
                    }}
                  />
                )
              )}
            </div>
          </div>

          <div
            className="
              flex
              gap-3
            "
          >
            <button
              type="button"
              onClick={handleClose}
              className="
                flex-1
                py-3
                rounded-xl
                bg-[#2A2A40]
                text-white
                hover:bg-[#343452]
                transition
              "
            >
              Cancel
            </button>

            <div className="flex-1">
              <Button
                type="submit"
                loading={loading}
              >
                {notebook
                  ? "Update"
                  : "Create"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NotebookModal;