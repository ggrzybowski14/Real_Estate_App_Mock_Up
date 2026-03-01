import type {
  DealAnalysis,
  ListingScoreBreakdown,
  RegulationResult
} from "@real-estate/domain";

interface RankingInput {
  listingId: string;
  analysis: DealAnalysis;
  regulation: RegulationResult;
  goalFitBonus: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

function bucketFromScore(score: number): ListingScoreBreakdown["bucket"] {
  if (score >= 70) {
    return "Good";
  }
  if (score >= 45) {
    return "Okay";
  }
  return "Bad";
}

export function rankListings(inputs: RankingInput[]): ListingScoreBreakdown[] {
  return inputs
    .map((input) => {
      const cashFlowScore = clamp(50 + input.analysis.monthlyCashFlow / 25);
      const returnScore = clamp(
        input.analysis.cashOnCashReturnPct * 4 + input.analysis.capRatePct * 4
      );

      const regulationPenalty =
        input.regulation.feasibilityFlag === "not_feasible"
          ? 35
          : input.regulation.feasibilityFlag === "check_required"
            ? 15
            : 0;
      const riskScore = clamp(100 - regulationPenalty - Math.abs(90 - input.analysis.breakEvenOccupancyPct));
      const goalFitScore = clamp(60 + input.goalFitBonus);

      const totalScore = clamp(
        cashFlowScore * 0.35 + returnScore * 0.3 + riskScore * 0.2 + goalFitScore * 0.15
      );

      return {
        listingId: input.listingId,
        totalScore,
        cashFlowScore,
        returnScore,
        riskScore,
        goalFitScore,
        bucket: bucketFromScore(totalScore)
      };
    })
    .sort((a, b) => b.totalScore - a.totalScore);
}
