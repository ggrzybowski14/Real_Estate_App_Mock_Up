import type { PropertyType } from "./investor-goal-profile";

export interface ListingFinancialHints {
  estimatedRent: number;
  annualTaxes: number;
  annualInsurance: number;
  annualMaintenancePct: number;
}

export interface ListingLocation {
  address: string;
  metroArea: string;
  latitude: number;
  longitude: number;
  neighborhood: string;
}

export interface Listing {
  id: string;
  source: "proxy_data";
  sourceUrl: string;
  sourceFreshnessDate: string;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: PropertyType;
  location: ListingLocation;
  financialHints: ListingFinancialHints;
  tags: string[];
}

export interface ListingsFilter {
  metroArea: string;
  minBudget?: number;
  maxBudget?: number;
  propertyTypes?: PropertyType[];
  minBedrooms?: number;
  maxBedrooms?: number;
}
