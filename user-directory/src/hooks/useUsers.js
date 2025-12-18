import { useEffect, useState } from "react";
import { fetchUsers } from "../services/userService";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  function addUser(newUser) {
    setUsers((prev) => [...prev, { id: Date.now(), ...newUser }]);
  }

  return { users, loading, error, addUser };
}
