import type { DealAnalysis, DealAssumptions, Listing } from "@real-estate/domain";

function toMonthlyRate(annualRatePct: number): number {
  return annualRatePct / 100 / 12;
}

function calculateMortgagePayment(
  principal: number,
  annualRatePct: number,
  loanTermYears: number
): number {
  const monthlyRate = toMonthlyRate(annualRatePct);
  const totalPayments = loanTermYears * 12;
  if (monthlyRate === 0) {
    return principal / totalPayments;
  }
  const numerator = monthlyRate * Math.pow(1 + monthlyRate, totalPayments);
  const denominator = Math.pow(1 + monthlyRate, totalPayments) - 1;
  return principal * (numerator / denominator);
}

export function analyzeListing(listing: Listing, assumptions: DealAssumptions): DealAnalysis {
  const downPayment = listing.price * (assumptions.downPaymentPct / 100);
  const financedAmount = listing.price - downPayment;
  const monthlyMortgage = calculateMortgagePayment(
    financedAmount,
    assumptions.annualInterestRatePct,
    assumptions.loanTermYears
  );

  const monthlyRent = listing.financialHints.estimatedRent;
  const monthlyRentAfterVacancy = monthlyRent * (1 - assumptions.vacancyPct / 100);
  const monthlyTaxes = listing.financialHints.annualTaxes / 12;
  const monthlyInsurance = listing.financialHints.annualInsurance / 12;
  const monthlyMaintenance =
    (listing.price * listing.financialHints.annualMaintenancePct) / 12;
  const monthlyPropertyManagement =
    monthlyRentAfterVacancy * (assumptions.propertyManagementPct / 100);

  const monthlyOperatingCosts =
    monthlyTaxes +
    monthlyInsurance +
    monthlyMaintenance +
    monthlyPropertyManagement +
    assumptions.otherMonthlyCosts;

  const monthlyCashFlow = monthlyRentAfterVacancy - monthlyOperatingCosts - monthlyMortgage;
  const noiAnnual = (monthlyRentAfterVacancy - monthlyOperatingCosts) * 12;
  const capRatePct = (noiAnnual / listing.price) * 100;

  const cashInvested = downPayment + assumptions.closingCosts + assumptions.rehabBudget;
  const annualCashFlow = monthlyCashFlow * 12;
  const cashOnCashReturnPct = cashInvested > 0 ? (annualCashFlow / cashInvested) * 100 : 0;

  const annualDebtService = monthlyMortgage * 12;
  const dscr = annualDebtService > 0 ? noiAnnual / annualDebtService : 0;

  const annualPotentialGross = monthlyRent * 12;
  const annualOperating = monthlyOperatingCosts * 12;
  const breakEvenOccupancyPct =
    annualPotentialGross > 0 ? ((annualOperating + annualDebtService) / annualPotentialGross) * 100 : 0;

  const appreciationRate = 0.03;
  const futureValue = listing.price * Math.pow(1 + appreciationRate, 5);
  const principalPaidApprox = financedAmount * 0.11;
  const totalGain = futureValue - listing.price + principalPaidApprox + annualCashFlow * 5;
  const fiveYearRoiPct = cashInvested > 0 ? (totalGain / cashInvested) * 100 : 0;

  return {
    monthlyMortgage,
    monthlyRentAfterVacancy,
    monthlyOperatingCosts,
    monthlyCashFlow,
    noiAnnual,
    capRatePct,
    cashOnCashReturnPct,
    dscr,
    breakEvenOccupancyPct,
    fiveYearRoiPct
  };
}
