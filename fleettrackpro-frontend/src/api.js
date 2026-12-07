const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

export async function login(email, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "Erreur de connexion");
    error.status = response.status;
    error.details = data.errors || [];
    throw error;
  }

  return data; // { success, token, user: { id, email, role } }
}
async function request(path, token, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "Erreur serveur");
    error.status = response.status;
    throw error;
  }

  return data;
}
export function fetchUsers(token) {
  return request("/users", token);
}

export function fetchTrucks(token) {
    return request("/trucks", token);
}
export function createTruck(token, values) {
  return request("/trucks", token, { method: "POST", body: JSON.stringify(values) });
}

export function updateTruck(token, id, values) {
  return request(`/trucks/${id}`, token, { method: "PUT", body: JSON.stringify(values) });
}

export function archiveTruck(token, id) {
  return request(`/trucks/${id}/archive`, token, { method: "PATCH" });
}

export function fetchTrips(token) {
  return request("/trips", token);
}

export function fetchTrailers(token) {
  return request("/trailers", token);
}

export function fetchTripById(token, id) {
  return request(`/trips/${id}`, token);
}

export function updateTripStatus(token, id, status) {
  return request(`/trips/${id}/status`, token, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function updateTripData(token, id, values) {
  return request(`/trips/${id}/data`, token, {
    method: "PATCH",
    body: JSON.stringify(values),
  });
}