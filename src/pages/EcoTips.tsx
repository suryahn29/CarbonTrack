import { useState } from "react";
import {
  Check,
  Droplets,
  Bus,
  Zap,
  Salad,
  Recycle,
  ShoppingBag,
  Sun,
  Target,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useApp } from "../context/AppContext";

interface EcoTip {
  id: number;
  category: string;
  title: string;
  desc: string;
  impact: string;
  icon: LucideIcon;
  tag: string;
}

const tips: EcoTip[] = [
  {
    id: 1,
    category: "Transport",
    title: "Try public transport for one commute",
    desc: "Replace a solo motorbike or car trip with a bus ride, walk or cycle when practical.",
    impact: "Potentially lower travel emissions",
    icon: Bus,
    tag: "Getting around",
  },
  {
    id: 2,
    category: "Energy",
    title: "Switch off standby devices",
    desc: "Unplug chargers and switch off devices when they are not in use. Small savings add up over time.",
    impact: "Reduce avoidable electricity use",
    icon: Zap,
    tag: "At home",
  },
  {
    id: 3,
    category: "Food",
    title: "Plan one plant-forward meal",
    desc: "Try a meal built around lentils, beans, vegetables or seasonal produce.",
    impact: "Can reduce food-related emissions",
    icon: Salad,
    tag: "Food choices",
  },
  {
    id: 4,
    category: "Waste",
    title: "Carry a reusable bottle",
    desc: "Keep a refillable bottle with you to avoid buying single-use plastic bottles.",
    impact: "Reduce single-use waste",
    icon: Droplets,
    tag: "Daily routine",
  },
  {
    id: 5,
    category: "Shopping",
    title: "Pause before your next purchase",
    desc: "Choose durable products, repair what you can and consider second-hand options.",
    impact: "Support lower-waste consumption",
    icon: ShoppingBag,
    tag: "Buy mindfully",
  },
  {
    id: 6,
    category: "Waste",
    title: "Separate dry and wet waste",
    desc: "Keep recyclables clean and dry, and follow your local waste collection rules.",
    impact: "Make responsible disposal easier",
    icon: Recycle,
    tag: "At home",
  },
  {
    id: 7,
    category: "Energy",
    title: "Use daylight when possible",
    desc: "Open curtains during the day and use efficient lighting when you need it.",
    impact: "Reduce lighting energy use",
    icon: Sun,
    tag: "At home",
  },
];

export default function EcoTips() {
  const [done, setDone] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("ct-tips") || "[]") as number[];
    } catch {
      return [];
    }
  });
  const toggle = (id: number) =>
    setDone((previous) => {
      const next = previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id];
      localStorage.setItem("ct-tips", JSON.stringify(next));
      return next;
    });
  const { goal, updateGoal } = useApp();

  return (
    <div>
      <SectionHeading
        eyebrow="MAKE A POSITIVE DIFFERENCE"
        title="Eco actions"
        description="Simple, practical changes you can try in everyday life."
      />
      <div className="eco-hero">
        <div>
          <span className="banner-kicker">YOUR ACTION PLAN</span>
          <h2>
            Progress over
            <br />
            <em>perfection.</em>
          </h2>
          <p>
            Pick one action that feels realistic. Build consistency before
            adding more.
          </p>
        </div>
        <div className="eco-progress">
          <div className="eco-progress-number">
            {done.length}
            <small> / {tips.length}</small>
          </div>
          <span>actions completed</span>
          <div className="progress-track">
            <span style={{ width: `${(done.length / tips.length) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="tips-toolbar">
        <div>
          <h3>Ideas for a lighter footprint</h3>
          <p>Mark an action when you've given it a try.</p>
        </div>
        <span className="tip-count">{done.length} completed</span>
      </div>
      <div className="tips-grid">
        {tips.map(({ id, category, title, desc, impact, icon: Icon }) => (
          <article
            className={`tip-card ${done.includes(id) ? "completed" : ""}`}
            key={id}
          >
            <div className="tip-card-top">
              <span className="tip-icon">
                <Icon size={19} />
              </span>
              <span className="tip-category">{category}</span>
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <div className="tip-impact">
              <span>↗</span>
              {impact}
            </div>
            <button
              className={`tip-action ${done.includes(id) ? "done" : ""}`}
              onClick={() => toggle(id)}
            >
              {done.includes(id) ? (
                <>
                  <Check size={15} /> Tried this
                </>
              ) : (
                <>
                  Mark as tried <ChevronRight size={15} />
                </>
              )}
            </button>
          </article>
        ))}
      </div>
      <section className="panel goal-settings">
        <div>
          <span className="goal-settings-icon">
            <Target size={19} />
          </span>
          <div>
            <h3>Personal tracking goal</h3>
            <p>
              Choose a reference target for the total emissions shown in your
              dashboard.
            </p>
          </div>
        </div>
        <label>
          <input
            type="number"
            min="10"
            value={goal}
            onChange={(event) => updateGoal(event.target.value)}
          />
          <span>kg CO₂e</span>
        </label>
      </section>
    </div>
  );
}
