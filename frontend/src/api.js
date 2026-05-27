const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL must be configured in the frontend environment.");
}

export async function loginWithBasicAuth(email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${email}:${password}`)}`
    }
  });

  if (!response.ok) {
    throw new Error("Login failed. Please check your email and password.");
  }

  return response.json();
}

export async function registerAccount({ email, displayName, password }) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, displayName, password })
  });

  if (response.status === 409) {
    throw new Error("An account with this email already exists.");
  }

  if (!response.ok) {
    throw new Error("Registration failed. Please check your details and try again.");
  }

  return response.json();
}

export async function fetchCurrentUser(accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error("Your profile could not be loaded.");
  }

  return response.json();
}
