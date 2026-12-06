import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingDown, Leaf, Target, CalendarDays } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import { useApp } from "../context/AppContext";
import type { BarChartPoint } from "../types";

const palette = [
  "#4f9666",
  "#e4b66a",
  "#7d9dbb",
  "#a58cba",
  "#d58b70",
  "#80aaa0",
];
interface CategoryPoint {
  name: string;
  value: number;
}

export default function Analytics() {
  const { activities, total, goal } = useApp();
  const categoryData = useMemo<CategoryPoint[]>(() => {
    const map: Record<string, number> = {};
    activities.forEach((activity) => {
      map[activity.category] = (map[activity.category] || 0) + activity.co2;
    });
    return Object.entries(map)
      .map(([name, value]) => ({
        name:
          name === "bike"
            ? "Motorbike"
            : name === "plant"
              ? "Plant-based"
              : name[0].toUpperCase() + name.slice(1),
        value: Number(value.toFixed(2)),
      }))
      .sort((a, b) => b.value - a.value);
  }, [activities]);
  const weekData = useMemo<BarChartPoint[]>(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const key = d.toISOString().slice(0, 10);
        return {
          day: d.toLocaleDateString("en-IN", { weekday: "short" }),
          value: Number(
            activities
              .filter((a) => a.date === key)
              .reduce((sum, a) => sum + a.co2, 0)
              .toFixed(2),
          ),
        };
      }),
    [activities],
  );
  const top = categoryData[0];

  return (
    <div>
      <SectionHeading
        eyebrow="UNDERSTAND YOUR PATTERNS"
        title="Insights & analytics"
        description="Explore your footprint by category and see how your activity changes over time."
      />
      <div className="stats-grid analytics-stats">
        <StatCard
          label="Total emissions"
          value={total.toFixed(1)}
          unit="kg CO₂e"
          change="All time"
          caption="across logged entries"
          icon={Leaf}
        />
        <StatCard
          label="Top contributor"
          value={top ? top.name : "—"}
          unit=""
          change={top ? `${top.value.toFixed(1)} kg` : ""}
          caption="highest category"
          icon={TrendingDown}
          tone="amber"
        />
        <StatCard
          label="Personal target"
          value={goal}
          unit="kg CO₂e"
          change={`${Math.min(100, (total / goal) * 100).toFixed(0)}% used`}
          caption="your chosen goal"
          icon={Target}
          tone="purple"
        />
      </div>
      <div className="analytics-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Emissions by category</h3>
              <p>Where your footprint comes from.</p>
            </div>
          </div>
          <div className="donut-wrap">
            <ResponsiveContainer width="100%" height={235}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={67}
                  outerRadius={94}
                  paddingAngle={3}
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={palette[index % palette.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} kg CO₂e`, "Emissions"]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>{total.toFixed(1)}</strong>
              <span>kg CO₂e</span>
            </div>
          </div>
          <div className="legend-list">
            {categoryData.map((entry, index) => (
              <div key={entry.name}>
                <span>
                  <i style={{ background: palette[index % palette.length] }} />
                  {entry.name}
                </span>
                <strong>{entry.value.toFixed(1)} kg</strong>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Daily emissions</h3>
              <p>Your tracked activity over the last 7 days.</p>
            </div>
            <CalendarDays size={18} className="panel-symbol" />
          </div>
          <div className="bar-chart">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={weekData}
                margin={{ top: 15, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 5"
                  vertical={false}
                  stroke="var(--line)"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                  }}
                  formatter={(value) => [`${value} kg CO₂e`, "Emissions"]}
                />
                <Bar
                  dataKey="value"
                  fill="#5b9b6d"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={34}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <div className="insight-strip">
        <span>✦</span>
        <div>
          <strong>Your data, your insight.</strong>
          <p>
            As you log more activities, these charts will give you a clearer
            picture of your personal patterns. Use them to choose one realistic
            habit to improve next.
          </p>
        </div>
      </div>
    </div>
  );
}
