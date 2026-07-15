function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/60
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          border
          border-[#2A2A40]
          bg-[#1A1A2E]
          p-6
          shadow-2xl
        "
      >
        {/* Title */}

        <h2 className="text-xl font-semibold text-white">
          {title}
        </h2>

        {/* Message */}

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          {message}
        </p>

        {/* Actions */}

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onCancel}
            disabled={loading}
            className="
              rounded-lg
              border
              border-[#2A2A40]
              px-4
              py-2
              text-white
              transition
              hover:bg-[#24243A]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="
              rounded-lg
              bg-gradient-to-r
              from-sky-600
              to-cyan-500
              px-4
              py-2
              font-medium
              text-white
              transition
              hover:opacity-90
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {loading
              ? "Deleting..."
              : confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}

export default ConfirmDialog;