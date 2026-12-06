import { Link } from "react-router-dom";
import {
  Activity as ActivityIcon,
  Zap,
  Leaf,
  Target,
  Plus,
  ArrowUpRight,
  CircleHelp,
} from "lucide-react";
import { useMemo } from "react";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import ActivityList from "../components/ActivityList";
import { useApp } from "../context/AppContext";
import type { ChartPoint } from "../types";

export default function Dashboard() {
  const { activities, total, goal, removeActivity } = useApp();
  const chartData = useMemo<ChartPoint[]>(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const key = d.toISOString().slice(0, 10);
        return {
          day: d.toLocaleDateString("en-IN", { weekday: "short" }),
          emissions: activities
            .filter((a) => a.date === key)
            .reduce((sum, a) => sum + a.co2, 0),
        };
      }),
    [activities],
  );
  const today = new Date().toISOString().slice(0, 10);
  const todayTotal = activities
    .filter((a) => a.date === today)
    .reduce((sum, a) => sum + a.co2, 0);
  const progress = Math.min(100, (total / goal) * 100);

  return (
    <div>
      <SectionHeading
        eyebrow="YOUR PERSONAL OVERVIEW"
        title="Good morning, Surya."
        description="Here's a snapshot of the footprint you're creating and the progress you're making."
        action={
          <Link to="/calculator" className="button button-green">
            <Plus size={16} /> Log activity
          </Link>
        }
      />
      <div className="welcome-banner">
        <div>
          <span className="banner-kicker">YOUR PLANET CHECK-IN</span>
          <h2>
            Awareness is the first step
            <br />
            toward <em>positive change.</em>
          </h2>
          <p>Keep tracking your choices. Every small improvement adds up.</p>
          <Link to="/eco-tips" className="banner-link">
            Explore ways to reduce impact <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="banner-illustration">
          <div className="banner-planet">🌎</div>
          <span className="planet-ring ring-a" />
          <span className="planet-ring ring-b" />
          <span className="spark spark-a">✦</span>
          <span className="spark spark-b">✧</span>
        </div>
      </div>
      <div className="stats-grid">
        <StatCard
          label="Total footprint"
          value={total.toFixed(1)}
          unit="kg CO₂e"
          change="Tracked"
          caption="all logged activity"
          icon={Leaf}
        />
        <StatCard
          label="Today's emissions"
          value={todayTotal.toFixed(1)}
          unit="kg CO₂e"
          change="Today"
          caption="daily activity"
          icon={Zap}
          tone="amber"
        />
        <StatCard
          label="Activities logged"
          value={activities.length}
          unit="entries"
          change="Growing"
          caption="your activity history"
          icon={ActivityIcon}
          tone="blue"
        />
        <StatCard
          label="Reduction goal"
          value={goal}
          unit="kg CO₂e"
          change={`${Math.max(0, 100 - progress).toFixed(0)}% left`}
          caption="personal target"
          icon={Target}
          tone="purple"
        />
      </div>
      <div className="dashboard-grid">
        <ChartCard data={chartData} />
        <section className="panel goal-panel">
          <div className="panel-heading">
            <div>
              <h3>Your monthly goal</h3>
              <p>Stay mindful, one day at a time.</p>
            </div>
            <Target size={19} className="panel-symbol" />
          </div>
          <div className="goal-number">
            {total.toFixed(1)}
            <small> / {goal} kg</small>
          </div>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="goal-meta">
            <span>{progress.toFixed(0)}% of goal used</span>
            <span>{Math.max(0, goal - total).toFixed(1)} kg remaining</span>
          </div>
          <div className="goal-note">
            <CircleHelp size={15} /> This is a personal tracking target, not a
            health or compliance threshold.
          </div>
          <Link to="/analytics" className="panel-link">
            View progress <ArrowUpRight size={15} />
          </Link>
        </section>
      </div>
      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent activity</h3>
            <p>Your latest footprint entries.</p>
          </div>
          <Link to="/activity" className="panel-link">
            View all <ArrowUpRight size={15} />
          </Link>
        </div>
        <ActivityList items={activities} onRemove={removeActivity} compact />
      </section>
      <div className="disclaimer">
        <CircleHelp size={15} /> Carbon values are educational estimates based
        on illustrative emission factors. Actual emissions vary by location,
        provider and activity.
      </div>
    </div>
  );
}
