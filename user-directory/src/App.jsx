import { useState } from "react";
import useUsers from "./hooks/useUsers";
import UserList from "./components/UserList";
import SearchBar from "./components/SearchBar";
import UserModal from "./components/UserModal";
import UserFormSection from "./components/UserFormSection";

export default function App() {
  const { users, loading, error, addUser } = useUsers();
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return <p className="text-center text-gray-300 mt-20 text-xl">Loading...</p>;

  if (error)
    return (
      <p className="text-center text-red-500 mt-20 text-xl">
        Failed to load users.
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center px-4 py-8 text-white">
      <div className="w-full max-w-4xl">

        <h1 className="text-5xl font-extrabold text-center mb-10 text-white drop-shadow">
          User Directory
        </h1>

        <SearchBar onSearch={setSearch} />

        {/* NEW Centered form container */}
        <UserFormSection onAdd={addUser} />

        <UserList users={filtered} onSelectUser={setSelectedUser} />

        {selectedUser && (
          <UserModal 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)} 
          />
        )}
      </div>
    </div>
  );
}
