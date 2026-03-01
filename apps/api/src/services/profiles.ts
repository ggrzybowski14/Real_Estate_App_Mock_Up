import type { InvestorGoalProfile } from "@real-estate/domain";

const profilesByUser = new Map<string, InvestorGoalProfile>();
const savedSearchesByUser = new Map<string, string[]>();

export function upsertProfile(profile: InvestorGoalProfile): InvestorGoalProfile {
  profilesByUser.set(profile.userId, profile);
  return profile;
}

export function getProfile(userId: string): InvestorGoalProfile | null {
  return profilesByUser.get(userId) ?? null;
}

export function addSavedListing(userId: string, listingId: string): string[] {
  const existing = savedSearchesByUser.get(userId) ?? [];
  if (!existing.includes(listingId)) {
    existing.push(listingId);
  }
  savedSearchesByUser.set(userId, existing);
  return existing;
}

export function getSavedListings(userId: string): string[] {
  return savedSearchesByUser.get(userId) ?? [];
}
