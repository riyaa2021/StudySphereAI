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
        bg-[#0B2233]
        border
        border-[#1D4E72]
        text-white
        outline-none
        focus:border-sky-500
      "
    />
  );
}

export default SearchBar;