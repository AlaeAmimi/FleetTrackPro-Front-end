import { useState } from "react";

function LoginForm({ onLogin, pending, error }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldError, setFieldError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password) {
      setFieldError("Email et mot de passe requis");
      return;
    }

    setFieldError("");
    onLogin(email.trim(), password);
  }

  const message = fieldError || error;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        noValidate
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-bold text-blue-900 text-center">FleetTrackPRO</h1>
        <p className="text-slate-500 text-center mb-4">Sign in to your account</p>

        <label htmlFor="email" className="font-medium text-slate-700">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label htmlFor="password" className="font-medium text-slate-700">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {message && (
          <p role="alert" className="text-red-600 text-sm">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-3 p-3 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition disabled:opacity-60"
        >
          {pending ? "Connexion..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;