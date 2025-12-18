import AddUserForm from "./AddUserForm";

export default function UserFormSection({ onAdd }) {
  return (
    <div className="flex justify-center mt-10 mb-16 px-4">
      <div
        className="
          w-full max-w-xl
          bg-gray-900/70 backdrop-blur-xl
          border border-gray-800
          rounded-3xl shadow-2xl
          p-8
          transition hover:shadow-blue-500/10
        "
      >
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Create User
        </h2>

        <AddUserForm onAdd={onAdd} />
      </div>
    </div>
  );
}
