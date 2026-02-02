// Central API helper
// Handles all backend requests and errors

const BASE_URL = "https://hrms-lite-backend-sp58.onrender.com";


export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text ? JSON.parse(text).detail : "Something went wrong");
  }

  // Handle 204 No Content (DELETE)
  if (response.status === 204) {
    return null;
  }

  return response.json();
}
