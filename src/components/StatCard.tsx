import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  unit: string;
  change?: string;
  caption: string;
  icon: LucideIcon;
  tone?: "green" | "amber" | "blue" | "purple";
}

export default function StatCard({
  label,
  value,
  unit,
  change = "",
  caption,
  icon: Icon,
  tone = "green",
}: StatCardProps) {
  const down = String(change || "").startsWith("-");
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>
          <Icon size={19} />
        </span>
      </div>
      <div className="stat-value">
        {value}
        <small>{unit}</small>
      </div>
      <div className="stat-foot">
        <span className={`trend ${down ? "positive" : "neutral"}`}>
          {down ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{" "}
          {change}
        </span>
        <span>{caption}</span>
      </div>
    </div>
  );
}
