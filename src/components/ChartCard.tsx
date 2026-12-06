import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { ChartPoint } from "../types";

interface ChartCardProps {
  data: ChartPoint[];
  title?: string;
  subtitle?: string;
}

export default function ChartCard({
  data,
  title = "Your footprint trend",
  subtitle = "Daily carbon emissions",
}: ChartCardProps) {
  return (
    <section className="panel chart-panel">
      <div className="panel-heading">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span className="chart-period">LAST 7 DAYS</span>
      </div>
      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 12, right: 8, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="co2fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#69a879" stopOpacity={0.24} />
                <stop offset="100%" stopColor="#69a879" stopOpacity={0} />
              </linearGradient>
            </defs>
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
                color: "var(--text)",
              }}
              formatter={(value) => [
                `${Number(value).toFixed(1)} kg CO₂e`,
                "Emissions",
              ]}
            />
            <Area
              type="monotone"
              dataKey="emissions"
              stroke="#4f9666"
              strokeWidth={2.5}
              fill="url(#co2fill)"
              activeDot={{
                r: 5,
                fill: "#4f9666",
                stroke: "var(--card)",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
