import { useMemo, useState } from "react";
import type { GoalIntent, GoalProfileInput, PropertyType, Strategy } from "../../types";

interface GoalWizardProps {
  userId: string;
  onSubmit: (profile: GoalProfileInput) => Promise<void>;
}

const propertyTypeOptions: PropertyType[] = [
  "single_family",
  "condo",
  "townhome",
  "multifamily"
];
const strategyOptions: Strategy[] = [
  "long_term_rental",
  "house_hack",
  "fix_and_hold",
  "appreciation_focus"
];

export function GoalWizard({ userId, onSubmit }: GoalWizardProps) {
  const [intent, setIntent] = useState<GoalIntent>("invest");
  const [metroArea, setMetroArea] = useState("Phoenix Metro");
  const [budgetMin, setBudgetMin] = useState(200000);
  const [budgetMax, setBudgetMax] = useState(500000);
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>(["single_family"]);
  const [strategy, setStrategy] = useState<Strategy>("long_term_rental");
  const [wantsToLiveInProperty, setWantsToLiveInProperty] = useState<boolean | null>(null);
  const [searchingOutsideMetro, setSearchingOutsideMetro] = useState<boolean | null>(null);
  const [prioritizeCashFlow, setPrioritizeCashFlow] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const showUnsureChecklist = intent === "unsure";
  const canSubmit = useMemo(() => {
    if (budgetMax < budgetMin || propertyTypes.length === 0 || !metroArea.trim()) {
      return false;
    }
    if (!showUnsureChecklist) {
      return true;
    }
    return (
      wantsToLiveInProperty !== null &&
      searchingOutsideMetro !== null &&
      prioritizeCashFlow !== null
    );
  }, [
    budgetMax,
    budgetMin,
    metroArea,
    propertyTypes.length,
    prioritizeCashFlow,
    searchingOutsideMetro,
    showUnsureChecklist,
    wantsToLiveInProperty
  ]);

  const togglePropertyType = (propertyType: PropertyType) => {
    setPropertyTypes((previous) =>
      previous.includes(propertyType)
        ? previous.filter((value) => value !== propertyType)
        : [...previous, propertyType]
    );
  };

  const submit = async () => {
    if (!canSubmit) {
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        userId,
        intent,
        metroArea,
        budget: { min: budgetMin, max: budgetMax },
        propertyTypes,
        strategy,
        discoveryAnswers: {
          wantsToLiveInProperty,
          searchingOutsideMetro,
          prioritizeCashFlow
        }
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2>Set Your Real Estate Goal</h2>
      <p>Tell us your intent so we can personalize listings and analysis.</p>

      <div className="field">
        <label>Goal intent</label>
        <select value={intent} onChange={(event) => setIntent(event.target.value as GoalIntent)}>
          <option value="invest">I am investing</option>
          <option value="live_in">I want to live in the property</option>
          <option value="unsure">I am not sure yet</option>
        </select>
      </div>

      {showUnsureChecklist && (
        <div className="checklist">
          <h3>Quick checklist</h3>
          <YesNoQuestion
            label="Do you want to live in the property?"
            value={wantsToLiveInProperty}
            onChange={setWantsToLiveInProperty}
          />
          <YesNoQuestion
            label="Are you searching outside your metro area?"
            value={searchingOutsideMetro}
            onChange={setSearchingOutsideMetro}
          />
          <YesNoQuestion
            label="Is monthly cash flow your top priority?"
            value={prioritizeCashFlow}
            onChange={setPrioritizeCashFlow}
          />
        </div>
      )}

      <div className="field">
        <label>Metro area</label>
        <input value={metroArea} onChange={(event) => setMetroArea(event.target.value)} />
      </div>

      <div className="field-row">
        <div className="field">
          <label>Min budget</label>
          <input
            type="number"
            value={budgetMin}
            onChange={(event) => setBudgetMin(Number(event.target.value))}
          />
        </div>
        <div className="field">
          <label>Max budget</label>
          <input
            type="number"
            value={budgetMax}
            onChange={(event) => setBudgetMax(Number(event.target.value))}
          />
        </div>
      </div>

      <div className="field">
        <label>Property types</label>
        <div className="chip-wrap">
          {propertyTypeOptions.map((propertyType) => (
            <button
              key={propertyType}
              type="button"
              className={propertyTypes.includes(propertyType) ? "chip chip-active" : "chip"}
              onClick={() => togglePropertyType(propertyType)}
            >
              {propertyType}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Investor strategy</label>
        <select value={strategy} onChange={(event) => setStrategy(event.target.value as Strategy)}>
          {strategyOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <button type="button" disabled={!canSubmit || submitting} onClick={submit}>
        {submitting ? "Saving..." : "Save Goals and Continue"}
      </button>
    </section>
  );
}

function YesNoQuestion({
  label,
  value,
  onChange
}: {
  label: string;
  value: boolean | null;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="field-row">
        <button
          type="button"
          className={value === true ? "chip chip-active" : "chip"}
          onClick={() => onChange(true)}
        >
          Yes
        </button>
        <button
          type="button"
          className={value === false ? "chip chip-active" : "chip"}
          onClick={() => onChange(false)}
        >
          No
        </button>
      </div>
    </div>
  );
}
