import { useState, type FormEvent } from "react";
import {
  CarFront,
  Bike,
  Bus,
  Plane,
  Zap,
  Flame,
  Utensils,
  Calculator as CalcIcon,
  Plus,
  CheckCircle2,
  Info,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useApp } from "../context/AppContext";
import { factors, calculateActivity } from "../data/emissions";
import type { ActivityCategory } from "../types";

interface CalculatorOption {
  key: ActivityCategory;
  icon: LucideIcon;
  group: string;
  hint: string;
}

const options: CalculatorOption[] = [
  {
    key: "car",
    icon: CarFront,
    group: "Transport",
    hint: "Average car travel",
  },
  { key: "bike", icon: Bike, group: "Transport", hint: "Motorbike or scooter" },
  { key: "bus", icon: Bus, group: "Transport", hint: "Public bus travel" },
  {
    key: "flight",
    icon: Plane,
    group: "Transport",
    hint: "Air distance travelled",
  },
  {
    key: "electricity",
    icon: Zap,
    group: "Home energy",
    hint: "Electricity consumption",
  },
  { key: "lpg", icon: Flame, group: "Home energy", hint: "LPG consumed" },
  { key: "meat", icon: Utensils, group: "Food", hint: "Meat-based meals" },
  { key: "plant", icon: Utensils, group: "Food", hint: "Plant-based meals" },
];

export default function Calculator() {
  const { addActivity } = useApp();
  const [category, setCategory] = useState<ActivityCategory>("car");
  const [quantity, setQuantity] = useState("10");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const factor = factors[category];
  const estimate = calculateActivity(category, quantity, factor.unit);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (Number(quantity) <= 0) return;
    addActivity({
      title: factor.label,
      category,
      quantity: Number(quantity),
      unit: factor.unit,
      date,
      note,
    });
    setSaved(true);
    setNote("");
    window.setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div>
      <SectionHeading
        eyebrow="MEASURE YOUR IMPACT"
        title="Carbon calculator"
        description="Log everyday activities to estimate the carbon emissions behind them."
      />
      <div className="calculator-layout">
        <form className="panel calculator-panel" onSubmit={submit}>
          <div className="panel-heading">
            <div>
              <h3>What activity would you like to log?</h3>
              <p>Choose a category to get started.</p>
            </div>
            <span className="step-count">01 / 03</span>
          </div>
          <div className="category-grid">
            {options.map(({ key, icon: Icon, hint }) => (
              <button
                type="button"
                key={key}
                className={`category-option ${category === key ? "selected" : ""}`}
                onClick={() => setCategory(key)}
              >
                <span className="category-icon">
                  <Icon size={19} />
                </span>
                <span>
                  <strong>{factors[key].label}</strong>
                  <small>{hint}</small>
                </span>
                {category === key && (
                  <CheckCircle2 className="category-check" size={17} />
                )}
              </button>
            ))}
          </div>
          <div className="form-divider" />
          <div className="panel-heading">
            <div>
              <h3>Tell us a little more</h3>
              <p>Enter the amount for this activity.</p>
            </div>
            <span className="step-count">02 / 03</span>
          </div>
          <div className="form-grid">
            <label className="field-label">
              Quantity <span>*</span>
              <div className="input-with-unit">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  required
                />
                <span>{factor.unit}</span>
              </div>
            </label>
            <label className="field-label">
              Activity date
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </label>
            <label className="field-label field-full">
              Note <small>(optional)</small>
              <input
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="e.g. Commute to college"
              />
            </label>
          </div>
          <div className="form-divider" />
          <div className="form-bottom">
            <div>
              <span className="step-count">03 / 03</span>
              <p>Review and save your activity.</p>
            </div>
            <button className="button button-green" type="submit">
              <Plus size={16} /> Add to activity log
            </button>
          </div>
          {saved && (
            <div className="success-message">
              <CheckCircle2 size={17} /> Activity added to your tracker.
            </div>
          )}
        </form>
        <aside className="estimate-column">
          <div className="estimate-card">
            <div className="estimate-top">
              <span className="estimate-icon">
                <CalcIcon size={19} />
              </span>
              <span>LIVE ESTIMATE</span>
            </div>
            <div className="estimate-number">
              {estimate.toFixed(2)}
              <small>kg CO₂e</small>
            </div>
            <p>Estimated emissions for this activity.</p>
            <div className="estimate-equation">
              <span>
                {quantity || 0} {factor.unit}
              </span>
              <span>×</span>
              <span>{factor.factor} kg</span>
            </div>
            <div className="estimate-rule" />
          </div>
          <div className="info-card">
            <Info size={17} />
            <div>
              <strong>How is this calculated?</strong>
              <p>
                We multiply your activity quantity by an illustrative emission
                factor. Factors are simplified estimates for this educational
                demo.
              </p>
            </div>
          </div>
          <div className="estimate-tip">
            <span>🌿</span>
            <div>
              <strong>Every action counts</strong>
              <p>
                Try comparing different transport choices or meal types to see
                how your estimated footprint changes.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
