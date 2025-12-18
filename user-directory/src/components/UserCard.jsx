export default function UserCard({ user, onSelect }) {
  return (
    <div
      onClick={() => onSelect(user)}
      className="
        group cursor-pointer
        bg-gray-950 border border-gray-800
        rounded-2xl p-5
        transition-all
        hover:border-blue-500/50 hover:shadow-xl
        active:scale-[0.98]
      "
    >
      <h3 className="text-lg font-semibold text-white group-hover:text-blue-400">
        {user.name}
      </h3>

      <p className="text-gray-400 text-sm mt-1">📧 {user.email}</p>
      <p className="text-gray-400 text-sm">📱 {user.phone}</p>
    </div>
  );
}
