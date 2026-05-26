import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { fetchCurrentUser, loginWithBasicAuth } from "./api";
import "./styles.css";

/** Main React component for the milestone login walkthrough. */
function App() {
  const [email, setEmail] = useState("student@bht-quickshare.local");
  const [password, setPassword] = useState("Password123!");
  const [accessToken, setAccessToken] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const loginResponse = await loginWithBasicAuth(email, password);
      setAccessToken(loginResponse.accessToken);

      const me = await fetchCurrentUser(loginResponse.accessToken);
      setCurrentUser(me);
    } catch (loginError) {
      setAccessToken(null);
      setCurrentUser(null);
      setError(loginError.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleLogout() {
    setAccessToken(null);
    setCurrentUser(null);
    setError("");
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">BHT QuickShare</p>
        <h1>Milestone 1 authentication walkthrough</h1>
        <p>
          Login starts with Basic Authentication. After the backend returns a JWT, the frontend keeps it
          only in React memory and uses it to call the protected user endpoint.
        </p>
      </section>

      <section className="panel" aria-labelledby="login-title">
        <div className="panel-header">
          <div>
            <h2 id="login-title">Sign in</h2>
            <p>Use the seeded test account or your configured demo user.</p>
          </div>
          {currentUser && (
            <button className="secondary-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          )}
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label>
            Email
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              required
            />
          </label>
          <button className="primary-button" disabled={isLoading} type="submit">
            {isLoading ? "Signing in..." : "Login and load /api/me"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {currentUser && (
          <div className="user-card">
            <h3>Current user from /api/me</h3>
            <dl>
              <div>
                <dt>ID</dt>
                <dd>{currentUser.id}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{currentUser.email}</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{currentUser.displayName}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{currentUser.role}</dd>
              </div>
            </dl>
          </div>
        )}

        {accessToken && (
          <p className="security-note">
            JWT is active in memory for this session. It is not stored in Local Storage.
          </p>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
