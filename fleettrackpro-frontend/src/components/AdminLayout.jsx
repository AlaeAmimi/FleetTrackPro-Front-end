
import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
  const items = [
    { path: "/admin/utilisateurs", label: "Utilisateurs" },
    { path: "/admin/camions", label: "Camions" },
    { path: "/admin/remorques", label: "Remorques" },
    { path: "/admin/trajets", label: "Trajets" },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <nav
        aria-label="Menu administrateur"
        className="md:w-56 flex md:flex-col gap-2"
      >
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `p-3 rounded-lg text-left ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "bg-white text-slate-700"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <section className="flex-1">
        <Outlet />
      </section>
    </div>
  );
}

export default AdminLayout;
