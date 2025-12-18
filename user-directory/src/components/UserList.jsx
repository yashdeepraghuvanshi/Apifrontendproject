import UserCard from "./UserCard";

export default function UserList({ users, onSelectUser }) {
  if (users.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-12">
        No users found. Try adding one 👀
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onSelect={onSelectUser}
        />
      ))}
    </div>
  );
}
