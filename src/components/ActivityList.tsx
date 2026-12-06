import {
  CarFront,
  Zap,
  Bus,
  Utensils,
  Bike,
  Plane,
  Flame,
  Trash2,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { dateLabel } from "../utils/format";
import type { ActivityCategory, ActivityItem } from "../types";

const icons: Record<ActivityCategory, LucideIcon> = {
  car: CarFront,
  bike: Bike,
  bus: Bus,
  flight: Plane,
  electricity: Zap,
  lpg: Flame,
  meat: Utensils,
  plant: Utensils,
};

interface ActivityListProps {
  items: ActivityItem[];
  onRemove?: (id: string) => void;
  compact?: boolean;
}

export default function ActivityList({
  items,
  onRemove,
  compact = false,
}: ActivityListProps) {
  const shown = compact ? items.slice(0, 5) : items;

  return (
    <div className="activity-list">
      {shown.map((item) => {
        const Icon = icons[item.category] || ArrowUpRight;
        return (
          <div className="activity-row" key={item.id}>
            <span className="activity-icon">
              <Icon size={17} />
            </span>
            <div className="activity-info">
              <strong>{item.title}</strong>
              <small>
                {dateLabel(item.date)} · {item.quantity} {item.unit}
              </small>
            </div>
            <strong className="activity-co2">
              {Number(item.co2).toFixed(1)} <small>kg</small>
            </strong>
            {onRemove && (
              <button
                className="icon-button delete-button"
                title="Delete activity"
                onClick={() => onRemove(item.id)}
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        );
      })}
      {!shown.length && (
        <div className="empty-state">
          No activities yet. Add your first activity in the calculator.
        </div>
      )}
    </div>
  );
}
