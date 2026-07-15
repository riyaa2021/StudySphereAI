// AuthLayout placeholder
function AuthLayout({
  title,
  subtitle,
  children,
}) {
  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-[#071A2A]
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          bg-[#0D2436]
          border
          border-[#1D4E72]
          rounded-3xl
          p-8
          shadow-2xl
        "
      >
        <div className="mb-8 text-center">
          <h1
            className="
            text-3xl
            font-bold
            bg-gradient-to-r
            from-sky-400
            to-cyan-400
            bg-clip-text
            text-transparent
            "
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-zinc-400 mt-2">
              {subtitle}
            </p>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}

export default AuthLayout;