export type FeasibilityFlag = "likely_allowed" | "check_required" | "not_feasible";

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

export interface DealAnalysis {
  monthlyMortgage: number;
  monthlyRentAfterVacancy: number;
  monthlyOperatingCosts: number;
  monthlyCashFlow: number;
  noiAnnual: number;
  capRatePct: number;
  cashOnCashReturnPct: number;
  dscr: number;
  breakEvenOccupancyPct: number;
  fiveYearRoiPct: number;
}

export interface RegulationResult {
  listingId: string;
  feasibleStrategies: string[];
  feasibilityFlag: FeasibilityFlag;
  notes: string[];
  sourceCitations: string[];
}

export interface ListingScoreBreakdown {
  listingId: string;
  totalScore: number;
  cashFlowScore: number;
  returnScore: number;
  riskScore: number;
  goalFitScore: number;
  bucket: "Good" | "Okay" | "Bad";
}
