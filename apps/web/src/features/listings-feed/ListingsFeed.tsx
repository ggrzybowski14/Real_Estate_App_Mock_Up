import { useMemo } from "react";
import type { Listing } from "../../types";

interface ListingsFeedProps {
  listings: Listing[];
  rankingByListingId: Record<string, { bucket: "Good" | "Okay" | "Bad"; totalScore: number }>;
  onAnalyze: (listingId: string) => Promise<void>;
  onSave: (listingId: string) => Promise<void>;
}

export function ListingsFeed({ listings, rankingByListingId, onAnalyze, onSave }: ListingsFeedProps) {
  const grouped = useMemo(() => {
    const result: Record<"Good" | "Okay" | "Bad", Listing[]> = {
      Good: [],
      Okay: [],
      Bad: []
    };
    for (const listing of listings) {
      const bucket = rankingByListingId[listing.id]?.bucket ?? "Okay";
      result[bucket].push(listing);
    }
    return result;
  }, [listings, rankingByListingId]);

  return (
    <section className="card">
      <h2>Matched Listings</h2>
      <p>Sorted into Good / Okay / Bad options for quick triage.</p>

      <MapPreview listings={listings} />

      {(["Good", "Okay", "Bad"] as const).map((bucket) => (
        <div key={bucket} className="bucket">
          <h3>
            {bucket} ({grouped[bucket].length})
          </h3>
          <div className="listing-grid">
            {grouped[bucket].map((listing) => (
              <article key={listing.id} className="listing-card">
                <h4>{listing.title}</h4>
                <p>
                  {listing.location.neighborhood}, {listing.location.metroArea}
                </p>
                <p>
                  ${listing.price.toLocaleString()} | {listing.bedrooms} bd / {listing.bathrooms} ba |{" "}
                  {listing.sqft.toLocaleString()} sqft
                </p>
                <p>Rent est: ${listing.financialHints.estimatedRent.toLocaleString()}/mo</p>
                <p>
                  Score: {rankingByListingId[listing.id]?.totalScore?.toFixed(1) ?? "pending"} | Freshness:{" "}
                  {listing.sourceFreshnessDate}
                </p>
                <div className="field-row">
                  <button type="button" onClick={() => onAnalyze(listing.id)}>
                    Analyze
                  </button>
                  <button type="button" onClick={() => onSave(listing.id)}>
                    Save
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function MapPreview({ listings }: { listings: Listing[] }) {
  return (
    <div className="map">
      <strong>Map view (free proxy)</strong>
      <ul>
        {listings.map((listing) => (
          <li key={listing.id}>
            {listing.title} - ({listing.location.latitude.toFixed(3)},{" "}
            {listing.location.longitude.toFixed(3)})
          </li>
        ))}
      </ul>
    </div>
  );
}
