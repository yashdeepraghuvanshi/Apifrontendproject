export default function SearchBar({ onSearch }) {
  return (
    <div className="relative mb-10">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>

      <input
        placeholder="Search users by name or email"
        onChange={(e) => onSearch(e.target.value)}
        className="
          w-full pl-12 pr-4 py-3
          bg-gray-950 text-white
          border border-gray-800 rounded-2xl
          shadow-lg
          focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30
          transition-all
        "
      />
    </div>
  );
}
