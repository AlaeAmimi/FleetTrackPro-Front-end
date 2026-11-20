import UserCard from "./UserCard";

function UserList({ users, selectedId, onSelect }) {
  return (
    <ul className="flex flex-col gap-2">
      {users.map((user) => (
        <UserCard
          key={user._id}
          user={user}
          selected={user._id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

export default UserList;