const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL must be configured in the frontend environment.");
}

/** Sends the first login request with Basic Authentication and receives a JWT. */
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

/** Calls the protected /api/me endpoint with an in-memory JWT. */
export async function fetchCurrentUser(accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error("The protected user endpoint could not be loaded.");
  }

  return response.json();
}
