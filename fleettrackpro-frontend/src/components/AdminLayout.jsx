function AdminLayout({ activeView, onNavigate, children }) {
  const items = [
    { id: "users", label: "Utilisateurs" },
    { id: "trucks", label: "Camions" },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <nav aria-label="Menu administrateur" className="md:w-56 flex md:flex-col gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            aria-current={activeView === item.id ? "page" : undefined}
            className={`p-3 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeView === item.id ? "bg-blue-900 text-white" : "bg-white text-slate-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <section className="flex-1">{children}</section>
    </div>
  );
}

export default AdminLayout;