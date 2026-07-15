// SearchBar component placeholder
function SearchBar({
  value,
  onChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      value={value}
      onChange={onChange}
      className="
        w-full
        mb-5
        px-4
        py-3
        rounded-xl
        bg-[#1A1A2E]
        border
        border-[#2A2A40]
        text-white
        outline-none
        focus:border-purple-500
      "
    />
  );
}

export default SearchBar;