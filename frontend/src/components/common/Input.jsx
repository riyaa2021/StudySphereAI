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
          bg-[#121220]
          border
          border-[#2A2A40]
          text-white
          outline-none
          transition
          focus:border-purple-500
          focus:ring-2
          focus:ring-purple-500/30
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