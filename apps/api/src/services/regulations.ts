import fs from "node:fs";
import path from "node:path";
import type { Listing, RegulationResult } from "@real-estate/domain";

interface RegulationRules {
  metroArea: string;
  rules: Array<{
    propertyTypes: string[];
    strategy: string;
    feasibilityFlag: RegulationResult["feasibilityFlag"];
    notes: string[];
    sourceCitations: string[];
  }>;
}

const regulationFile = path.resolve(
  process.cwd(),
  "../../data/regulations/single-metro-rules.json"
);
const regulationRules: RegulationRules = JSON.parse(fs.readFileSync(regulationFile, "utf-8"));

export function getRegulationResultForListing(
  listing: Listing,
  strategy: string
): RegulationResult {
  const matchingRule = regulationRules.rules.find(
    (rule) => rule.strategy === strategy && rule.propertyTypes.includes(listing.propertyType)
  );

  if (!matchingRule) {
    return {
      listingId: listing.id,
      feasibleStrategies: [],
      feasibilityFlag: "check_required",
      notes: ["No exact rule mapping found for this property type and strategy."],
      sourceCitations: ["Manual review required"]
    };
  }

  return {
    listingId: listing.id,
    feasibleStrategies: [strategy],
    feasibilityFlag: matchingRule.feasibilityFlag,
    notes: matchingRule.notes,
    sourceCitations: matchingRule.sourceCitations
  };
}
