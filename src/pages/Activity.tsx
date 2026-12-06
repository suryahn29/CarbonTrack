import { useState } from "react";
import { Search, Plus, Filter, Download } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import { useApp } from "../context/AppContext";

export default function Activity() {
  const { activities, removeActivity } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const filtered = activities.filter(
    (activity) =>
      (activity.title.toLowerCase().includes(query.toLowerCase()) ||
        activity.category.includes(query.toLowerCase())) &&
      (filter === "all" || activity.category === filter),
  );

  const exportCsv = () => {
    const rows: (string | number)[][] = [
      ["Date", "Activity", "Category", "Quantity", "Unit", "CO2e kg"],
      ...filtered.map((activity) => [
        activity.date,
        activity.title,
        activity.category,
        activity.quantity,
        activity.unit,
        activity.co2,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "carbontrack-activities.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <SectionHeading
        eyebrow="YOUR FOOTPRINT HISTORY"
        title="Activity log"
        description="A record of the everyday choices you've tracked."
        action={
          <Link to="/calculator" className="button button-green">
            <Plus size={16} /> Add activity
          </Link>
        }
      />
      <div className="panel activity-table-panel">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search activities..."
            />
          </div>
          <div className="toolbar-actions">
            <div className="select-wrap">
              <Filter size={15} />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="all">All categories</option>
                <option value="car">Car</option>
                <option value="bike">Motorbike</option>
                <option value="bus">Bus</option>
                <option value="flight">Flight</option>
                <option value="electricity">Electricity</option>
                <option value="lpg">LPG</option>
                <option value="meat">Meat-based meal</option>
                <option value="plant">Plant-based meal</option>
              </select>
            </div>
            <button
              className="button button-outline button-small"
              onClick={exportCsv}
            >
              <Download size={15} /> Export CSV
            </button>
          </div>
        </div>
        <div className="activity-table-heading">
          <span>ACTIVITY</span>
          <span>EMISSIONS</span>
          <span>ACTION</span>
        </div>
        <div className="activity-list full-list">
          {filtered.map((item) => (
            <div className="activity-row" key={item.id}>
              <span className="activity-icon activity-dot">•</span>
              <div className="activity-info">
                <strong>{item.title}</strong>
                <small>
                  {item.date} · {item.quantity} {item.unit}
                </small>
              </div>
              <strong className="activity-co2">
                {Number(item.co2).toFixed(2)} <small>kg CO₂e</small>
              </strong>
              <button
                className="remove-text"
                onClick={() => removeActivity(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
          {!filtered.length && (
            <div className="empty-state">
              No matching activities. Try another search or add a new entry.
            </div>
          )}
        </div>
        <div className="table-footer">
          Showing {filtered.length} of {activities.length} activities{" "}
          <span>Estimates shown in kg CO₂e</span>
        </div>
      </div>
    </div>
  );
}
