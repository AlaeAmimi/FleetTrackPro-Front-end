
import { Outlet } from "react-router-dom";

function AppShell({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">FleetTrackPRO</h1>

        <div className="flex items-center gap-4">
          <span>{user.email} ({user.role})</span>

          <button
            onClick={onLogout}
            className="underline focus:outline-none focus:ring-2 focus:ring-white"
          >
            Déconnexion
          </button>
        </div>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppShell;
