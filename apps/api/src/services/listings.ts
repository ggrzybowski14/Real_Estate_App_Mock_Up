import type { ListingsFilter, Listing } from "@real-estate/domain";
import { mockListings } from "../data/mockListings.js";

export function filterListings(filters: ListingsFilter): Listing[] {
  return mockListings.filter((listing) => {
    if (
      filters.metroArea &&
      listing.location.metroArea.toLowerCase() !== filters.metroArea.toLowerCase()
    ) {
      return false;
    }
    if (filters.minBudget && listing.price < filters.minBudget) {
      return false;
    }
    if (filters.maxBudget && listing.price > filters.maxBudget) {
      return false;
    }
    if (filters.propertyTypes?.length && !filters.propertyTypes.includes(listing.propertyType)) {
      return false;
    }
    if (filters.minBedrooms && listing.bedrooms < filters.minBedrooms) {
      return false;
    }
    if (filters.maxBedrooms && listing.bedrooms > filters.maxBedrooms) {
      return false;
    }
    return true;
  });
}

export function getListingById(listingId: string): Listing | null {
  return mockListings.find((listing) => listing.id === listingId) ?? null;
}
