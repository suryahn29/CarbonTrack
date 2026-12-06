import { useLocation, Link } from "react-router-dom";
import { Menu, Sun, Moon, Bell, ChevronRight } from "lucide-react";
import { useApp } from "../context/AppContext";

const titles: Record<string, string> = {
  "/": "Home",
  "/dashboard": "Overview",
  "/calculator": "Carbon calculator",
  "/activity": "Activity log",
  "/analytics": "Insights & analytics",
  "/eco-tips": "Eco actions",
};

interface TopbarProps {
  onMenu: () => void;
}

export default function Topbar({ onMenu }: TopbarProps) {
  const location = useLocation();
  const { theme, setTheme } = useApp();

  return (
    <header className="topbar">
      <div className="crumbs">
        <button className="icon-button menu-button" onClick={onMenu}>
          <Menu size={20} />
        </button>
        <Link to="/">Workspace</Link>
        <ChevronRight size={14} />
        <span>{titles[location.pathname] || "Overview"}</span>
      </div>
      <div className="top-actions">
        <span className="top-date">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
          })}
        </span>
        <button
          className="icon-button"
          title="Toggle theme"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          className="icon-button notification-button"
          title="Notifications"
        >
          <Bell size={18} />
          <i />
        </button>
        <div className="avatar">S</div>
      </div>
    </header>
  );
}
