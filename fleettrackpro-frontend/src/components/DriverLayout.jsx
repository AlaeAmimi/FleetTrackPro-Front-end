function DriverLayout({ user, children }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-blue-900">
        Bienvenue, {user.email}
      </h2>
      <nav aria-label="Menu chauffeur">
        <span className="inline-block p-3 rounded-lg bg-blue-900 text-white">Mes trajets</span>
      </nav>
      <section>{children}</section>
    </div>
  );
}

export default DriverLayout;