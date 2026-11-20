function ProtectedView({ session, allowedRoles, children }) {
  if (!session || !allowedRoles.includes(session.user.role)) {
    return (
      <p role="alert" className="p-4 bg-red-50 text-red-700 rounded-lg">
        Accès refusé
      </p>
    );
  }
  return children;
}

export default ProtectedView;