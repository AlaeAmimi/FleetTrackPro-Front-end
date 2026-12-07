
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import MyTripsView from "./components/MyTripsView";
import TripDetails from "./components/TripDetails";

import {
  login,
  fetchUsers,
  fetchTrucks,
  fetchTrips,
  fetchTrailers,
  createTruck,
  updateTruck,
  archiveTruck,
} from "./api";
import LoginForm from "./components/LoginForm";
import AppShell from "./components/AppShell";
import AdminLayout from "./components/AdminLayout";
import DriverLayout from "./components/DriverLayout";
import RequireAuth from "./components/RequireAuth";
import RequireRole from "./components/RequireRole";

import UsersView from "./components/UsersView";
import TrucksView from "./components/TrucksView";
import TrailersView from "./components/TrailersView";


function App() {
  const [session, setSession] = useState(null);
  const [pending, setPending] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [users, setUsers] = useState([]);
  const [usersStatus, setUsersStatus] = useState("idle");
  const [usersError, setUsersError] = useState("");

  const [trucks, setTrucks] = useState([]);
  const [trucksStatus, setTrucksStatus] = useState("idle");
  const [trucksError, setTrucksError] = useState("");

  const [trailers, setTrailers] = useState([]);
  const [trailersStatus, setTrailersStatus] = useState("idle");
  const [trailersError, setTrailersError] = useState("");


  const [trips, setTrips] = useState([]);
  const [tripsStatus, setTripsStatus] = useState("idle");
  const [tripsError, setTripsError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  

  // Load the list corresponding to the current URL.
  useEffect(() => {
    if (!session) return;

    let ignore = false;

    async function loadData() {
      if (location.pathname === "/admin/utilisateurs") {
        setUsersStatus("loading");
        setUsersError("");

        try {
          const data = await fetchUsers(session.token);

          if (!ignore) {
            setUsers(data.users);
            setUsersStatus("idle");
          }
        } catch (err) {
          if (!ignore) {
            if (err.status === 401) {
              resetSession();
              setLoginError("Session expirée, veuillez vous reconnecter");
              navigate("/login", { replace: true });
              return;
            }

            setUsersError(
              err.status === 403
                ? "Accès refusé"
                : err.message || "Serveur injoignable"
            );
            setUsersStatus("error");
          }
        }
      }

      if (location.pathname === "/admin/camions") {
        setTrucksStatus("loading");
        setTrucksError("");

        try {
          const data = await fetchTrucks(session.token);

          if (!ignore) {
            setTrucks(data.trucks);
            setTrucksStatus("idle");
          }
        } catch (err) {
          if (!ignore) {
            if (err.status === 401) {
              resetSession();
              setLoginError("Session expirée, veuillez vous reconnecter");
              navigate("/login", { replace: true });
              return;
            }

            setTrucksError(
              err.status === 403
                ? "Accès refusé"
                : err.message || "Serveur injoignable"
            );
            setTrucksStatus("error");
          }
        }
      }
      if (
        session?.user?.role === "chauffeur" &&
        location.pathname === "/chauffeur/trajets"
      ) {
        setTripsStatus("loading");

        fetchTrips(session.token)
          .then((data) => {
            setTrips(data.trips);
            setTripsStatus("success");
          })
          .catch((error) => {
            setTripsError(error.message);
            setTripsStatus("error");
          });
      }
      if (
        session?.user?.role === "admin" &&
        location.pathname === "/admin/trajets"
      ) {
        setTripsStatus("loading");

        fetchTrips(session.token)
          .then((data) => {
            setTrips(data.trips);
            setTripsStatus("success");
          })
          .catch((error) => {
            setTripsError(error.message);
            setTripsStatus("error");
          });
      }
      if (
        session?.user?.role === "admin" &&
        location.pathname === "/admin/remorques"
      ) {
        setTrailersStatus("loading");
        setTrailersError("");

        fetchTrailers(session.token)
          .then((data) => {
            setTrailers(data.trailers);
            setTrailersStatus("success");
          })
          .catch((error) => {
            setTrailersError(error.message);
            setTrailersStatus("error");
          });
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [session, location.pathname]);

  function resetSession() {
    setSession(null);

    setUsers([]);
    setUsersStatus("idle");
    setUsersError("");

    setTrucks([]);
    setTrucksStatus("idle");
    setTrucksError("");
  }

  function handleAuthError(err) {
    if (err.status === 401) {
      resetSession();
      setLoginError("Session expirée, veuillez vous reconnecter");
      navigate("/login", { replace: true });
    }
  }

  async function handleCreateTruck(values) {
    try {
      const data = await createTruck(session.token, values);
      setTrucks((current) => [...current, data.truck]);
      return data.truck;
    } catch (err) {
      handleAuthError(err);
      throw err;
    }
  }

  async function handleUpdateTruck(id, values) {
    try {
      const data = await updateTruck(session.token, id, values);

      setTrucks((current) =>
        current.map((truck) =>
          truck._id === id ? data.truck : truck
        )
      );

      return data.truck;
    } catch (err) {
      handleAuthError(err);
      throw err;
    }
  }

  async function handleArchiveTruck(id) {
    try {
      await archiveTruck(session.token, id);

      setTrucks((current) =>
        current.filter((truck) => truck._id !== id)
      );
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

      setSession({
        token: data.token,
        user: data.user,
      });

      const roleHome =
        data.user.role === "admin"
          ? "/admin"
          : "/chauffeur";

      const requestedPath = location.state?.from?.pathname;

      const destination =
        data.user.role === "admin" &&
        requestedPath?.startsWith("/admin")
          ? requestedPath
          : data.user.role === "chauffeur" &&
            requestedPath?.startsWith("/chauffeur")
          ? requestedPath
          : roleHome;

      navigate(destination, { replace: true });
    } catch (err) {
      setLoginError(
        err.status ? err.message : "Serveur injoignable"
      );
    } finally {
      setPending(false);
    }
  }

  function handleLogout() {
    resetSession();
    setLoginError("");
    navigate("/login", { replace: true });
  }

  const roleHome =
    session?.user.role === "admin"
      ? "/admin"
      : "/chauffeur";

  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/login"
        element={
          session ? (
            <Navigate to={roleHome} replace />
          ) : (
            <LoginForm
              onLogin={handleLogin}
              pending={pending}
              error={loginError}
            />
          )
        }
      />

      {/* Root route */}
      <Route
        path="/"
        element={
          <Navigate
            to={session ? roleHome : "/login"}
            replace
          />
        }
      />

      {/* Authentication protection */}
      <Route element={<RequireAuth session={session} />}>
        <Route
          element={
            <AppShell
              user={session?.user}
              onLogout={handleLogout}
            />
          }
        >
          {/* Admin routes */}
          <Route
            element={
              <RequireRole
                session={session}
                allowedRoles={["admin"]}
              />
            }
          >
            <Route path="/admin" element={<AdminLayout />}>
              <Route
                index
                element={<Navigate to="utilisateurs" replace />}
              />

              <Route
                path="utilisateurs"
                element={
                  <UsersView
                    users={users}
                    status={usersStatus}
                    error={usersError}
                  />
                }
              />

              <Route
                path="camions"
                element={
                  <TrucksView
                    trucks={trucks}
                    status={trucksStatus}
                    error={trucksError}
                    onCreate={handleCreateTruck}
                    onUpdate={handleUpdateTruck}
                    onArchive={handleArchiveTruck}
                  />
                }
              />

              <Route
                path="trajets"
                element={
                  <MyTripsView
                    trips={trips}
                    status={tripsStatus}
                    error={tripsError}
                  />
                }
              />
              <Route
                path="trajets/:id"
                element={<TripDetails session={session} />}
              />

              <Route
                path="remorques"
                element={
                  <TrailersView
                    trailers={trailers}
                    status={trailersStatus}
                    error={trailersError}
                  />
                }
              />
            </Route>
          </Route>

          {/* Driver routes */}
          <Route
            element={
              <RequireRole
                session={session}
                allowedRoles={["chauffeur"]}
              />
            }
          >
            <Route
              path="/chauffeur"
              element={<DriverLayout user={session?.user} />}
            >
              <Route
                index
                element={<Navigate to="trajets" replace />}
              />

              <Route
                path="trajets"
                element={
                  <MyTripsView
                    trips={trips}
                    status={tripsStatus}
                    error={tripsError}
                  />
                }
              />

              <Route
                path="trajets/:id"
                element={<TripDetails session={session} />}
              />
            </Route>
          </Route>
        </Route>
      </Route>

      {/* Forbidden */}
      <Route
        path="/403"
        element={
          <div className="p-8 text-center">
            <h1 className="text-3xl font-bold text-red-700">
              403 - Accès refusé
            </h1>
            <p>Vous n'avez pas accès à cette page.</p>
          </div>
        }
      />

      {/* Not found */}
      <Route
        path="*"
        element={
          <div className="p-8 text-center">
            <h1 className="text-3xl font-bold">
              404 - Page introuvable
            </h1>
            <p>Cette page n'existe pas.</p>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
