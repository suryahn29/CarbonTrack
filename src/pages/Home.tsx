import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Leaf,
  Sprout,
  ChartNoAxesCombined,
  ShieldCheck,
  ChevronRight,
  MoveRight,
} from "lucide-react";
import { useApp } from "../context/AppContext";
export default function Home() {
  const { total } = useApp();
  return (
    <div className="home-page">
      <div className="home-nav">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Leaf size={21} />
          </span>
          <span>
            carbon<span className="brand-light">track</span>
          </span>
        </Link>
        <div>
          <a href="#how-it-works">How it works</a>
          <Link to="/dashboard" className="button button-dark">
            Open dashboard <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-pill">
            <span /> SDG 13 · CLIMATE ACTION
          </div>
          <h1>
            Make every
            <br />
            <em>choice</em> count.
          </h1>
          <p className="hero-description">
            Understand your everyday carbon footprint, discover where it comes
            from, and take small steps toward a lighter impact on our planet.
          </p>
          <div className="hero-actions">
            <Link to="/calculator" className="button button-green">
              Calculate my footprint <MoveRight size={17} />
            </Link>
            <Link to="/dashboard" className="text-link">
              Explore dashboard <ChevronRight size={16} />
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars">
              <span>🌱</span>
              <span>♻️</span>
              <span>🌍</span>
            </div>
            <span>Better habits begin with awareness.</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="hero-art">
            <div className="art-sun" />
            <div className="art-hill hill-back" />
            <div className="art-hill hill-front" />
            <div className="art-tree tree-one">
              <i />
              <b />
            </div>
            <div className="art-tree tree-two">
              <i />
              <b />
            </div>
            <div className="art-path" />
            <div className="art-stat">
              <span className="art-stat-icon">
                <Sprout size={17} />
              </span>
              <div>
                <strong>{total.toFixed(1)} kg</strong>
                <small>CO₂e tracked so far</small>
              </div>
              <span className="art-arrow">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <div className="floating-note">
              <span>✦</span> One planet. Every action matters.
            </div>
          </div>
          <div className="hero-caption">
            A more conscious way to move through the world.
          </div>
        </div>
      </section>
      <section className="home-metrics">
        <div>
          <strong>01</strong>
          <span>Measure your impact</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Understand your habits</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Make a difference</span>
        </div>
      </section>
      <section className="how-section" id="how-it-works">
        <div className="eyebrow">A CLEARER PICTURE</div>
        <h2>
          Small changes start
          <br />
          with <em>knowing.</em>
        </h2>
        <div className="feature-grid">
          <article>
            <span className="feature-icon">
              <ChartNoAxesCombined />
            </span>
            <h3>See your footprint</h3>
            <p>
              Bring transport, energy and food habits together in one simple
              view.
            </p>
          </article>
          <article>
            <span className="feature-icon">
              <ShieldCheck />
            </span>
            <h3>Find your biggest impact</h3>
            <p>
              Understand which everyday choices contribute most to your
              emissions.
            </p>
          </article>
          <article>
            <span className="feature-icon">
              <Sprout />
            </span>
            <h3>Grow better habits</h3>
            <p>
              Set a realistic goal and turn practical eco-friendly actions into
              a routine.
            </p>
          </article>
        </div>
      </section>
      <section className="home-cta">
        <div>
          <div className="eyebrow">YOUR NEXT STEP</div>
          <h2>
            The planet doesn't need
            <br />
            perfect. It needs <em>progress.</em>
          </h2>
        </div>
        <Link to="/calculator" className="button button-light">
          Start tracking <ArrowUpRight size={17} />
        </Link>
      </section>
      <footer className="home-footer">
        <span className="brand">
          <span className="brand-mark">
            <Leaf size={18} />
          </span>
          carbontrack
        </span>
        <span>Built for a greener tomorrow · SDG 13</span>
        <span>Educational footprint estimates</span>
      </footer>
    </div>
  );
}
