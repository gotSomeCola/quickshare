import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { fetchCurrentUser, loginWithBasicAuth, registerAccount } from "./api";
import "./styles.css";

function App() {
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("student@bht-quickshare.local");
  const [displayName, setDisplayName] = useState("");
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
      const authResponse = authMode === "login"
        ? await loginWithBasicAuth(email, password)
        : await registerAccount({ email, displayName, password });

      setAccessToken(authResponse.accessToken);
      const me = await fetchCurrentUser(authResponse.accessToken);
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

  function switchMode(nextMode) {
    setAuthMode(nextMode);
    setError("");
    setCurrentUser(null);
    setAccessToken(null);
  }

  const isRegistering = authMode === "register";

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">BHT QuickShare</p>
        <h1>Borrow what you need on campus.</h1>
        <p>
          Create urgent lending requests, find available helpers nearby, and keep handovers and returns
          easy to coordinate.
        </p>
      </section>

      <section className="panel" aria-labelledby="auth-title">
        <div className="panel-header">
          <div>
            <h2 id="auth-title">{isRegistering ? "Create account" : "Welcome back"}</h2>
            <p>
              {isRegistering
                ? "Join the campus lending network."
                : "Sign in to view and manage campus lending requests."}
            </p>
          </div>
          {currentUser && (
            <button className="secondary-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          )}
        </div>

        {!currentUser && (
          <div className="mode-switch" aria-label="Authentication mode">
            <button
              className={authMode === "login" ? "active" : ""}
              type="button"
              onClick={() => switchMode("login")}
            >
              Login
            </button>
            <button
              className={authMode === "register" ? "active" : ""}
              type="button"
              onClick={() => switchMode("register")}
            >
              Register
            </button>
          </div>
        )}

        <form className="login-form" onSubmit={handleLogin}>
          {isRegistering && (
            <label>
              Name
              <input
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                type="text"
                minLength="2"
                maxLength="80"
                required
              />
            </label>
          )}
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
            {isLoading ? "Please wait..." : isRegistering ? "Create account" : "Login"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {currentUser && (
          <div className="user-card">
            <h3>Your profile</h3>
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
            Your campus lending session is active until you log out or close this browser tab.
          </p>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
