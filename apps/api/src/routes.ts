import { Router } from "express";
import { z } from "zod";
import type { DealAssumptions, InvestorGoalProfile, PropertyType } from "@real-estate/domain";
import { upsertProfile, getProfile, addSavedListing, getSavedListings } from "./services/profiles.js";
import { filterListings, getListingById } from "./services/listings.js";
import { analyzeListing } from "./services/analyzer.js";
import { getRegulationResultForListing } from "./services/regulations.js";
import { rankListings } from "./services/ranking.js";

const goalProfileSchema = z.object({
  userId: z.string().min(1),
  intent: z.enum(["invest", "live_in", "unsure"]),
  metroArea: z.string().min(2),
  budget: z.object({
    min: z.number().nonnegative(),
    max: z.number().positive()
  }),
  propertyTypes: z.array(z.enum(["single_family", "condo", "townhome", "multifamily"])),
  strategy: z.enum([
    "long_term_rental",
    "house_hack",
    "fix_and_hold",
    "appreciation_focus"
  ]),
  discoveryAnswers: z.object({
    wantsToLiveInProperty: z.boolean().nullable(),
    searchingOutsideMetro: z.boolean().nullable(),
    prioritizeCashFlow: z.boolean().nullable()
  })
});

const assumptionsSchema = z.object({
  downPaymentPct: z.number().min(0).max(100),
  annualInterestRatePct: z.number().min(0).max(30),
  loanTermYears: z.number().min(1).max(40),
  rehabBudget: z.number().min(0),
  vacancyPct: z.number().min(0).max(50),
  propertyManagementPct: z.number().min(0).max(30),
  closingCosts: z.number().min(0),
  otherMonthlyCosts: z.number().min(0)
});

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ ok: true });
});

apiRouter.post("/goals", (req, res) => {
  const parsed = goalProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const now = new Date().toISOString();
  const profile: InvestorGoalProfile = {
    id: `profile-${parsed.data.userId}`,
    ...parsed.data,
    updatedAt: now,
    createdAt: now
  };
  return res.json(upsertProfile(profile));
});

apiRouter.get("/goals/:userId", (req, res) => {
  const profile = getProfile(req.params.userId);
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }
  return res.json(profile);
});

apiRouter.get("/listings", (req, res) => {
  const propertyTypes = (req.query.propertyTypes as string | undefined)
    ?.split(",")
    .filter(Boolean) as PropertyType[] | undefined;

  const listings = filterListings({
    metroArea: (req.query.metroArea as string) ?? "",
    minBudget: req.query.minBudget ? Number(req.query.minBudget) : undefined,
    maxBudget: req.query.maxBudget ? Number(req.query.maxBudget) : undefined,
    minBedrooms: req.query.minBedrooms ? Number(req.query.minBedrooms) : undefined,
    maxBedrooms: req.query.maxBedrooms ? Number(req.query.maxBedrooms) : undefined,
    propertyTypes
  });

  return res.json({ listings });
});

apiRouter.post("/listings/:id/analyze", (req, res) => {
  const listing = getListingById(req.params.id);
  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }
  const parsed = assumptionsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const assumptions = parsed.data as DealAssumptions;
  const analysis = analyzeListing(listing, assumptions);
  const regulation = getRegulationResultForListing(listing, (req.query.strategy as string) ?? "long_term_rental");

  const ranked = rankListings([
    {
      listingId: listing.id,
      analysis,
      regulation,
      goalFitBonus: listing.tags.includes((req.query.strategy as string) ?? "") ? 20 : 0
    }
  ])[0];

  return res.json({
    listing,
    analysis,
    regulation,
    ranking: ranked
  });
});

apiRouter.post("/users/:userId/saved-listings/:listingId", (req, res) => {
  const saved = addSavedListing(req.params.userId, req.params.listingId);
  return res.json({ savedListingIds: saved });
});

apiRouter.get("/users/:userId/saved-listings", (req, res) => {
  return res.json({ savedListingIds: getSavedListings(req.params.userId) });
});

apiRouter.post("/rankings", (req, res) => {
  const userId = req.body.userId as string;
  const assumptions = assumptionsSchema.parse(req.body.assumptions) as DealAssumptions;
  const profile = getProfile(userId);
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }

  const listings = filterListings({
    metroArea: profile.metroArea,
    minBudget: profile.budget.min,
    maxBudget: profile.budget.max,
    propertyTypes: profile.propertyTypes
  });

  const ranked = rankListings(
    listings.map((listing) => {
      const analysis = analyzeListing(listing, assumptions);
      const regulation = getRegulationResultForListing(listing, profile.strategy);
      return {
        listingId: listing.id,
        analysis,
        regulation,
        goalFitBonus: listing.tags.includes(profile.strategy) ? 20 : 0
      };
    })
  );

  return res.json({ rankings: ranked });
});
