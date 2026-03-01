export type GoalIntent = "invest" | "live_in" | "unsure";
export type Strategy =
  | "long_term_rental"
  | "house_hack"
  | "fix_and_hold"
  | "appreciation_focus";
export type PropertyType = "single_family" | "condo" | "townhome" | "multifamily";

export interface GoalProfileInput {
  userId: string;
  intent: GoalIntent;
  metroArea: string;
  budget: {
    min: number;
    max: number;
  };
  propertyTypes: PropertyType[];
  strategy: Strategy;
  discoveryAnswers: {
    wantsToLiveInProperty: boolean | null;
    searchingOutsideMetro: boolean | null;
    prioritizeCashFlow: boolean | null;
  };
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: PropertyType;
  sourceFreshnessDate: string;
  location: {
    address: string;
    metroArea: string;
    neighborhood: string;
    latitude: number;
    longitude: number;
  };
  financialHints: {
    estimatedRent: number;
  };
}

export interface DealAssumptions {
  downPaymentPct: number;
  annualInterestRatePct: number;
  loanTermYears: number;
  rehabBudget: number;
  vacancyPct: number;
  propertyManagementPct: number;
  closingCosts: number;
  otherMonthlyCosts: number;
}
