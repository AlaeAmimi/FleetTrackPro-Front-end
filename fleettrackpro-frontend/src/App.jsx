import { useState } from "react";
import LoginForm from "./components/LoginForm";
import AppShell from "./components/AppShell";
import AdminLayout from "./components/AdminLayout";
import DriverLayout from "./components/DriverLayout";
import ProtectedView from "./components/ProtectedView";
import UsersView from "./components/UsersView";
import TrucksView from "./components/TrucksView";
import { login, fetchUsers, fetchTrucks, createTruck, updateTruck, archiveTruck } from "./api";

function App() {
  const [session, setSession] = useState(null); // { token, user } or null
  const [pending, setPending] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeView, setActiveView] = useState("users");

  const [users, setUsers] = useState([]);
  const [usersStatus, setUsersStatus] = useState("idle"); // idle | loading | error
  const [usersError, setUsersError] = useState("");

  const [trucks, setTrucks] = useState([]);
  const [trucksStatus, setTrucksStatus] = useState("idle"); // idle | loading | error
  const [trucksError, setTrucksError] = useState("");

  function resetSession() {
    setSession(null);
    setUsers([]);
    setUsersStatus("idle");
    setUsersError("");
    setActiveView("users");
    setTrucks([]);
    setTrucksStatus("idle");
    setTrucksError("");
  }

  async function loadUsers(token) {
    setUsersStatus("loading");
    setUsersError("");
    try {
      const data = await fetchUsers(token);
      setUsers(data.users);
      setUsersStatus("idle");
    } catch (err) {
      if (err.status === 401) {
        // Expired or invalid token: back to the login
        resetSession();
        setLoginError("Session expirée, veuillez vous reconnecter");
        return;
      }
      setUsersError(
        err.status === 403 ? "Accès refusé" : err.status ? err.message : "Serveur injoignable"
      );
      setUsersStatus("error");
    }
  }

  async function loadTrucks(token) {
    setTrucksStatus("loading");
    setTrucksError("");
    try {
      const data = await fetchTrucks(token);
      console.log("API RESPONSE:", data);
console.log("TRUCKS:", data.trucks);

setTrucks(data.trucks);
      setTrucksStatus("idle");
    } catch(err) {
      if(err.status === 401) {
        resetSession();
        setLoginError("Session expirée, veuillez vous reconnecter");
        return;
      }
      setTrucksError(
        err.status === 403 ? "Accès refusé" : err.status ? err.message : "Serveur injoignable"
      );
      setTrucksStatus("error");
    }
  }

  function handleAuthError(err) {
  if (err.status === 401) {
    resetSession();
    setLoginError("Session expirée, veuillez vous reconnecter");
  }
}

async function handleCreateTruck(values) {
  try {
    const data = await createTruck(session.token, values);
    setTrucks((current) => [...current, data.truck]);
    return data.truck;
  } catch (err) {
    handleAuthError(err);
    throw err; // the form shows the message
  }
}

  async function handleUpdateTruck(id, values) {
    try {
      const data = await updateTruck(session.token, id, values);
      setTrucks((current) => current.map((t) => (t._id === id ? data.truck : t)));
      return data.truck;
    } catch (err) {
      handleAuthError(err);
      throw err;
    }
  }

  async function handleArchiveTruck(id) {
    try {
      await archiveTruck(session.token, id);
      setTrucks((current) => current.filter((t) => t._id !== id));
    } catch (err) {
      handleAuthError(err);
      throw err;
    }
  }

  async function handleLogin(email, password) {
    setPending(true);
    setLoginError("");
    try {
      const data = await login(email, password);
      setSession({ token: data.token, user: data.user });
      setActiveView("users");
      if (data.user.role === "admin") {
        loadUsers(data.token);
      }
    } catch (err) {
      setLoginError(err.status ? err.message : "Serveur injoignable");
    } finally {
      setPending(false);
    }
  }

  function handleLogout() {
    resetSession();
    setLoginError("");
  }

  function handleNavigate(view) {
    setActiveView(view);
    if (view === "users") loadUsers(session.token);
    if (view === "trucks") loadTrucks(session.token);
  }

  if (!session) {
    return <LoginForm onLogin={handleLogin} pending={pending} error={loginError} />;
  }

  return (
    <AppShell user={session.user} onLogout={handleLogout}>
      {session.user.role === "admin" ? (
        <AdminLayout activeView={activeView} onNavigate={handleNavigate}>
          {activeView === "users" && (
            <ProtectedView session={session} allowedRoles={["admin"]}>
              <UsersView users={users} status={usersStatus} error={usersError} />
            </ProtectedView>
          )}
          {activeView === "trucks" && (
            <ProtectedView session={session} allowedRoles={["admin"]}>
            <TrucksView
              trucks={trucks}
              status={trucksStatus}
              error={trucksError}
              onCreate={handleCreateTruck}
              onUpdate={handleUpdateTruck}
              onArchive={handleArchiveTruck}
            />
          </ProtectedView>
          )}
        </AdminLayout>
      ) : (
        <DriverLayout user={session.user}>
          <p>Mes trajets (à venir)</p>
        </DriverLayout>
      )}
    </AppShell>
  );
}

export default App;