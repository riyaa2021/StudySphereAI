// Button component placeholder
function Button({
  children,
  loading,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={loading}
      className="
        w-full
        py-3
        rounded-xl
        font-semibold
        text-white
        bg-gradient-to-r
        from-purple-600
        to-pink-500
        hover:opacity-90
        transition
        disabled:opacity-50
      "
    >
      {loading
        ? "Please wait..."
        : children}
    </button>
  );
}

export default Button;