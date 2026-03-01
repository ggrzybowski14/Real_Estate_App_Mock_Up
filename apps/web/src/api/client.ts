import type { DealAssumptions, GoalProfileInput } from "../types";

const API_BASE = "http://localhost:4000/api";

export async function saveGoalProfile(profile: GoalProfileInput) {
  const response = await fetch(`${API_BASE}/goals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile)
  });
  if (!response.ok) {
    throw new Error("Failed to save goal profile");
  }
  return response.json();
}

export async function fetchListings(params: URLSearchParams) {
  const response = await fetch(`${API_BASE}/listings?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Failed to fetch listings");
  }
  return response.json();
}

export async function analyzeListing(
  listingId: string,
  strategy: string,
  assumptions: DealAssumptions
) {
  const response = await fetch(
    `${API_BASE}/listings/${listingId}/analyze?strategy=${encodeURIComponent(strategy)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(assumptions)
    }
  );
  if (!response.ok) {
    throw new Error("Failed to analyze listing");
  }
  return response.json();
}

export async function saveListing(userId: string, listingId: string) {
  const response = await fetch(`${API_BASE}/users/${userId}/saved-listings/${listingId}`, {
    method: "POST"
  });
  if (!response.ok) {
    throw new Error("Failed to save listing");
  }
  return response.json();
}

export async function fetchRankings(userId: string, assumptions: DealAssumptions) {
  const response = await fetch(`${API_BASE}/rankings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, assumptions })
  });
  if (!response.ok) {
    throw new Error("Failed to fetch rankings");
  }
  return response.json();
}
