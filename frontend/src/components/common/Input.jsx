function Input({
  label,
  error,
  ...props
}) {
  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium text-zinc-300">
        {label}
      </label>

      <input
        {...props}
        className="
          w-full
          px-4
          py-3
          rounded-xl
          bg-[#0B2233]
          border
          border-[#1D4E72]
          text-white
          outline-none
          transition
          focus:border-sky-500
          focus:ring-2
          focus:ring-sky-500/30
          placeholder:text-zinc-500
        "
      />

      {error && (
        <p className="text-red-400 text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;