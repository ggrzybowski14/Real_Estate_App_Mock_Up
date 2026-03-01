import type { Listing } from "@real-estate/domain";

export const mockListings: Listing[] = [
  {
    id: "l-1001",
    source: "proxy_data",
    sourceUrl: "https://example-open-data.local/listings/1001",
    sourceFreshnessDate: "2026-02-20",
    title: "Renovated 3BR with basement unit potential",
    price: 365000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1750,
    propertyType: "single_family",
    location: {
      address: "124 Brook Ave",
      metroArea: "Phoenix Metro",
      latitude: 33.4484,
      longitude: -112.074,
      neighborhood: "Downtown Fringe"
    },
    financialHints: {
      estimatedRent: 2650,
      annualTaxes: 3600,
      annualInsurance: 1800,
      annualMaintenancePct: 0.08
    },
    tags: ["long_term_rental", "adu_possible"]
  },
  {
    id: "l-1002",
    source: "proxy_data",
    sourceUrl: "https://example-open-data.local/listings/1002",
    sourceFreshnessDate: "2026-02-18",
    title: "Small multifamily near university",
    price: 520000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 2800,
    propertyType: "multifamily",
    location: {
      address: "77 Lemon St",
      metroArea: "Phoenix Metro",
      latitude: 33.4255,
      longitude: -111.94,
      neighborhood: "Tempe Core"
    },
    financialHints: {
      estimatedRent: 4100,
      annualTaxes: 6200,
      annualInsurance: 2500,
      annualMaintenancePct: 0.09
    },
    tags: ["long_term_rental", "student_demand"]
  },
  {
    id: "l-1003",
    source: "proxy_data",
    sourceUrl: "https://example-open-data.local/listings/1003",
    sourceFreshnessDate: "2026-02-15",
    title: "Townhome in HOA with low vacancy area",
    price: 299000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1220,
    propertyType: "townhome",
    location: {
      address: "801 Copper Rd",
      metroArea: "Phoenix Metro",
      latitude: 33.509,
      longitude: -112.089,
      neighborhood: "North Central"
    },
    financialHints: {
      estimatedRent: 2200,
      annualTaxes: 2900,
      annualInsurance: 1500,
      annualMaintenancePct: 0.06
    },
    tags: ["house_hack", "low_maintenance"]
  },
  {
    id: "l-1004",
    source: "proxy_data",
    sourceUrl: "https://example-open-data.local/listings/1004",
    sourceFreshnessDate: "2026-02-21",
    title: "Condo in high-demand rental corridor",
    price: 255000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 760,
    propertyType: "condo",
    location: {
      address: "500 Eastlake Blvd #203",
      metroArea: "Phoenix Metro",
      latitude: 33.61,
      longitude: -111.89,
      neighborhood: "Scottsdale South"
    },
    financialHints: {
      estimatedRent: 1900,
      annualTaxes: 2100,
      annualInsurance: 1200,
      annualMaintenancePct: 0.05
    },
    tags: ["long_term_rental", "appreciation_focus"]
  }
];
