import { NavLink, Link } from "react-router-dom";
import {
  Leaf,
  LayoutDashboard,
  Calculator,
  Activity,
  ChartNoAxesCombined,
  Sprout,
  X,
  Globe2,
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/calculator", label: "Carbon calculator", icon: Calculator },
  { to: "/activity", label: "Activity log", icon: Activity },
  {
    to: "/analytics",
    label: "Insights & analytics",
    icon: ChartNoAxesCombined,
  },
  { to: "/eco-tips", label: "Eco actions", icon: Sprout },
];

interface SidebarProps {
  mobileOpen: boolean;
  close: () => void;
}

export default function Sidebar({ mobileOpen, close }: SidebarProps) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileOpen ? "show" : ""}`}
        onClick={close}
      />
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="brand-row">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Leaf size={21} />
            </span>
            <span>
              carbon<span className="brand-light">track</span>
            </span>
          </Link>
          <button className="icon-button mobile-close" onClick={close}>
            <X size={19} />
          </button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={close}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              {to === "/calculator" && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="side-impact">
          <div className="impact-icon">
            <Globe2 size={19} />
          </div>
          <p className="impact-title">
            Small steps.
            <br />
            Lasting impact.
          </p>
          <p className="impact-copy">
            Every mindful choice moves us toward a healthier planet.
          </p>
          <div className="impact-line">
            <span />
          </div>
          <small>SDG 13 · CLIMATE ACTION</small>
        </div>
        <div className="sidebar-bottom">
          <span className="online-dot" /> Personal workspace{" "}
          <span className="version">v1.0</span>
        </div>
      </aside>
    </>
  );
}
