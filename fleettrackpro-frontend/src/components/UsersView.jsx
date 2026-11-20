import { useState } from "react";
import UserList from "./UserList";
import UserDetail from "./UserDetail";

function UsersView({ users, status, error }) {
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  // Derived during render: no extra state to keep in sync
  const visibleUsers = users.filter((user) => {
    const roleOk = roleFilter === "all" || user.role === roleFilter;
    const statusOk =
      statusFilter === "all" ||
      (statusFilter === "suspended" ? user.suspended : !user.suspended);
    return roleOk && statusOk;
  });
  const selectedUser = users.find((user) => user._id === selectedId) || null;

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "error") {
    return <p role="alert" className="text-red-600">{error}</p>;
  }
  if (users.length === 0) return <p>Aucun utilisateur.</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <div className="flex flex-col">
          <label htmlFor="role-filter" className="text-sm font-medium">Rôle</label>
          <select
            id="role-filter"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            className="p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous</option>
            <option value="admin">Admin</option>
            <option value="chauffeur">Chauffeur</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="status-filter" className="text-sm font-medium">État</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous</option>
            <option value="active">Actifs</option>
            <option value="suspended">Suspendus</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-slate-500">
        {visibleUsers.length} sur {users.length} utilisateur(s)
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          {visibleUsers.length === 0 ? (
            <p>Aucun résultat pour ce filtre.</p>
          ) : (
            <UserList users={visibleUsers} selectedId={selectedId} onSelect={setSelectedId} />
          )}
        </div>
        <div className="md:w-1/2">
          <UserDetail user={selectedUser} />
        </div>
      </div>
    </div>
  );
}

export default UsersView;