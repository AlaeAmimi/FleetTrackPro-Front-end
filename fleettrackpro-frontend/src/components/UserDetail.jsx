function UserDetail({ user }) {
  if (!user) {
    return <p className="text-slate-500">Sélectionnez un utilisateur.</p>;
  }

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200">
      <h3 className="text-lg font-semibold text-blue-900">
        {user.firstName} {user.lastName}
      </h3>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-slate-500">Email</dt>
        <dd>{user.email}</dd>
        <dt className="text-slate-500">Rôle</dt>
        <dd>{user.role}</dd>
        <dt className="text-slate-500">État</dt>
        <dd>{user.suspended ? "Suspendu" : "Actif"}</dd>
      </dl>
    </div>
  );
}

export default UserDetail;