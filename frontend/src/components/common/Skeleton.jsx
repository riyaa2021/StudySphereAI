function Skeleton({
  className = "",
}) {
  return (
    <div
      className={`
        animate-pulse
        rounded-md
        bg-[#2A2A40]
        ${className}
      `}
    />
  );
}

export default Skeleton;