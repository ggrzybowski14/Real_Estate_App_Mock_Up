export type GoalIntent = "invest" | "live_in" | "unsure";

export type InvestorStrategy =
  | "long_term_rental"
  | "house_hack"
  | "fix_and_hold"
  | "appreciation_focus";

export type PropertyType = "single_family" | "condo" | "townhome" | "multifamily";

export interface BudgetRange {
  min: number;
  max: number;
}

export interface GoalDiscoveryAnswers {
  wantsToLiveInProperty: boolean | null;
  searchingOutsideMetro: boolean | null;
  prioritizeCashFlow: boolean | null;
}

export interface InvestorGoalProfile {
  id: string;
  userId: string;
  intent: GoalIntent;
  metroArea: string;
  budget: BudgetRange;
  propertyTypes: PropertyType[];
  strategy: InvestorStrategy;
  discoveryAnswers: GoalDiscoveryAnswers;
  createdAt: string;
  updatedAt: string;
}
