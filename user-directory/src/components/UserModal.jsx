export default function UserModal({ user, onClose }) {
  return (
    <div
      className="
        fixed inset-0 z-50
        bg-black/60 backdrop-blur-sm
        flex items-center justify-center p-4
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full max-w-sm
          bg-gray-950 border border-gray-800
          rounded-3xl p-6
          shadow-2xl
          animate-scaleIn
        "
      >
        <h2 className="text-xl font-semibold text-white mb-4">
          {user.name}
        </h2>

        <div className="space-y-2 text-gray-400">
          <p>📧 {user.email}</p>
          <p>📱 {user.phone}</p>
        </div>

        <button
          onClick={onClose}
          className="
            mt-6 w-full py-3
            rounded-xl
            bg-gradient-to-r from-blue-600 to-indigo-600
            hover:from-blue-500 hover:to-indigo-500
            text-white font-medium
            transition active:scale-95
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}
