import { useMemo, useState } from "react";
import { GoalWizard } from "./features/goal-wizard/GoalWizard";
import { ListingsFeed } from "./features/listings-feed/ListingsFeed";
import { ListingAnalyzer } from "./features/listing-analyzer/ListingAnalyzer";
import {
  analyzeListing,
  fetchListings,
  fetchRankings,
  saveGoalProfile,
  saveListing
} from "./api/client";
import type { DealAssumptions, GoalProfileInput, Listing } from "./types";

const userId = "demo-user";

const defaultAssumptions: DealAssumptions = {
  downPaymentPct: 20,
  annualInterestRatePct: 6.5,
  loanTermYears: 30,
  rehabBudget: 12000,
  vacancyPct: 6,
  propertyManagementPct: 8,
  closingCosts: 9000,
  otherMonthlyCosts: 200
};

export default function App() {
  const [goalProfile, setGoalProfile] = useState<GoalProfileInput | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [assumptions, setAssumptions] = useState<DealAssumptions>(defaultAssumptions);
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [rankingByListingId, setRankingByListingId] = useState<
    Record<string, { bucket: "Good" | "Okay" | "Bad"; totalScore: number }>
  >({});
  const [status, setStatus] = useState<string>("Complete the goal wizard to begin.");

  const hasProfile = Boolean(goalProfile);
  const selectedListing = useMemo(
    () => listings.find((listing) => listing.id === selectedListingId) ?? null,
    [listings, selectedListingId]
  );

  const handleSaveGoals = async (profile: GoalProfileInput) => {
    setStatus("Saving goals and loading listings...");
    await saveGoalProfile(profile);
    setGoalProfile(profile);

    const params = new URLSearchParams({
      metroArea: profile.metroArea,
      minBudget: String(profile.budget.min),
      maxBudget: String(profile.budget.max),
      propertyTypes: profile.propertyTypes.join(",")
    });
    const listingResult = await fetchListings(params);
    setListings(listingResult.listings);

    const rankingResult = await fetchRankings(profile.userId, assumptions);
    const nextRanking = Object.fromEntries(
      rankingResult.rankings.map((ranking: any) => [
        ranking.listingId,
        { bucket: ranking.bucket, totalScore: ranking.totalScore }
      ])
    );
    setRankingByListingId(nextRanking);
    setStatus(`Loaded ${listingResult.listings.length} listings for ${profile.metroArea}.`);
  };

  const handleAnalyze = async (listingId: string) => {
    if (!goalProfile) {
      return;
    }
    setSelectedListingId(listingId);
    setStatus(`Analyzing ${listingId}...`);
    const result = await analyzeListing(listingId, goalProfile.strategy, assumptions);
    setAnalysisResult(result);
    setRankingByListingId((previous) => ({
      ...previous,
      [listingId]: {
        bucket: result.ranking.bucket,
        totalScore: result.ranking.totalScore
      }
    }));
    setStatus(`Analysis complete for ${listingId}.`);
  };

  const handleSaveListing = async (listingId: string) => {
    await saveListing(userId, listingId);
    setStatus(`Saved listing ${listingId} to your opportunity board.`);
  };

  return (
    <main className="app-shell">
      <header>
        <h1>Real Estate App Mock Up</h1>
        <p>
          Goal-first flow: define your strategy, browse matched listings, and analyze each deal.
        </p>
        <div className="status">{status}</div>
      </header>

      <GoalWizard userId={userId} onSubmit={handleSaveGoals} />

      {hasProfile && (
        <>
          <ListingsFeed
            listings={listings}
            rankingByListingId={rankingByListingId}
            onAnalyze={handleAnalyze}
            onSave={handleSaveListing}
          />

          <ListingAnalyzer
            selectedListingId={selectedListingId}
            assumptions={assumptions}
            setAssumptions={setAssumptions}
            analysisResult={analysisResult}
          />
        </>
      )}

      {selectedListing && (
        <section className="card">
          <h2>Selected Listing Snapshot</h2>
          <p>{selectedListing.title}</p>
          <p>
            {selectedListing.location.address}, {selectedListing.location.neighborhood}
          </p>
          <p>
            Price ${selectedListing.price.toLocaleString()} | Est. rent $
            {selectedListing.financialHints.estimatedRent.toLocaleString()}
          </p>
        </section>
      )}
    </main>
  );
}
