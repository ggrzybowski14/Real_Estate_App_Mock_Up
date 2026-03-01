import { useState } from "react";
import type { DealAssumptions } from "../../types";

interface ListingAnalyzerProps {
  selectedListingId: string | null;
  assumptions: DealAssumptions;
  setAssumptions: (assumptions: DealAssumptions) => void;
  analysisResult: any;
}

export function ListingAnalyzer({
  selectedListingId,
  assumptions,
  setAssumptions,
  analysisResult
}: ListingAnalyzerProps) {
  const [local, setLocal] = useState(assumptions);

  const update = (key: keyof DealAssumptions, value: number) => {
    const next = { ...local, [key]: value };
    setLocal(next);
    setAssumptions(next);
  };

  return (
    <section className="card">
      <h2>Listing Analyzer</h2>
      <p>Adjust assumptions and inspect the investment summary for a selected listing.</p>

      <div className="field-row wrap">
        <NumericInput
          label="Down payment %"
          value={local.downPaymentPct}
          onChange={(value) => update("downPaymentPct", value)}
        />
        <NumericInput
          label="Interest rate %"
          value={local.annualInterestRatePct}
          onChange={(value) => update("annualInterestRatePct", value)}
        />
        <NumericInput
          label="Loan term years"
          value={local.loanTermYears}
          onChange={(value) => update("loanTermYears", value)}
        />
        <NumericInput
          label="Rehab budget"
          value={local.rehabBudget}
          onChange={(value) => update("rehabBudget", value)}
        />
        <NumericInput
          label="Vacancy %"
          value={local.vacancyPct}
          onChange={(value) => update("vacancyPct", value)}
        />
        <NumericInput
          label="Mgmt %"
          value={local.propertyManagementPct}
          onChange={(value) => update("propertyManagementPct", value)}
        />
        <NumericInput
          label="Closing costs"
          value={local.closingCosts}
          onChange={(value) => update("closingCosts", value)}
        />
        <NumericInput
          label="Other monthly costs"
          value={local.otherMonthlyCosts}
          onChange={(value) => update("otherMonthlyCosts", value)}
        />
      </div>

      {!selectedListingId && <p>Select a listing and click Analyze.</p>}

      {analysisResult && (
        <div className="analysis-result">
          <h3>Analysis for {analysisResult.listing.id}</h3>
          <p>Monthly cash flow: ${analysisResult.analysis.monthlyCashFlow.toFixed(2)}</p>
          <p>Cap rate: {analysisResult.analysis.capRatePct.toFixed(2)}%</p>
          <p>Cash-on-cash: {analysisResult.analysis.cashOnCashReturnPct.toFixed(2)}%</p>
          <p>DSCR: {analysisResult.analysis.dscr.toFixed(2)}</p>
          <p>5-year ROI: {analysisResult.analysis.fiveYearRoiPct.toFixed(2)}%</p>
          <p>
            Regulation feasibility: {analysisResult.regulation.feasibilityFlag} (
            {analysisResult.regulation.notes.join("; ")})
          </p>
          <p>
            Ranking bucket: {analysisResult.ranking.bucket} ({analysisResult.ranking.totalScore.toFixed(1)})
          </p>
        </div>
      )}
    </section>
  );
}

function NumericInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <input type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </div>
  );
}
