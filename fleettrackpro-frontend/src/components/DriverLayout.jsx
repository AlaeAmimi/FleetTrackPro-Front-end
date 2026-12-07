
import { NavLink, Outlet } from "react-router-dom";

function DriverLayout({ user }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-blue-900">
        Bienvenue, {user.email}
      </h2>

      <nav aria-label="Menu chauffeur">
        <NavLink
          to="/chauffeur/trajets"
          className={({ isActive }) =>
            `inline-block p-3 rounded-lg ${
              isActive
                ? "bg-blue-900 text-white"
                : "bg-white text-slate-700"
            }`
          }
        >
          Mes trajets
        </NavLink>
      </nav>

      <section>
        <Outlet />
      </section>
    </div>
  );
}

export default DriverLayout;
