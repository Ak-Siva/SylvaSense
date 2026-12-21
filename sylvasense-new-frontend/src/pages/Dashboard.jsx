import React from "react";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Layers3,
  ScanSearch,
  Satellite,
  TreePine,
  Upload,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatusDot from "../components/StatusDot";

const modules = [
  {
    id: "image",
    title: "Image Analysis",
    description: "Upload forest imagery to detect trees, segment canopy crowns and estimate aboveground biomass.",
    detail: "TREE DETECTION · CANOPY · BIOMASS",
    icon: ScanSearch,
  },
  {
    id: "satellite",
    title: "Satellite Intelligence",
    description: "Explore Earth observation imagery and remote-sensing information from supported satellite sources.",
    detail: "SENTINEL · SPECTRAL · SAR",
    icon: Satellite,
  },
  {
    id: "change",
    title: "Change Detection",
    description: "Compare forest observations across dates and inspect areas showing vegetation change.",
    detail: "FOREST CHANGE · COMPARISON",
    icon: Layers3,
  },
  {
    id: "forecast",
    title: "AGB Forecast",
    description: "Explore aboveground biomass estimates and forecasting outputs for selected forest locations.",
    detail: "BIOMASS · FORECASTING",
    icon: BrainCircuit,
  },
];

function ModuleCard({ module, backendOnline, onClick }) {
  const Icon = module.icon;

  return (
    <button
      type="button"
      className="dashboard-module-card"
      onClick={onClick}
      aria-label={`Open ${module.title}`}
    >
      <div className="dashboard-module-card-top">
        <span className="dashboard-module-icon">
          <Icon size={22} />
        </span>
        <span className={`dashboard-module-status ${backendOnline ? "available" : "offline"}`}>
          <span />
          {backendOnline ? "SERVICE AVAILABLE" : "SERVICE OFFLINE"}
        </span>
      </div>

      <div className="dashboard-module-copy">
        <h3>{module.title}</h3>
        <p>{module.description}</p>
      </div>

      <div className="dashboard-module-bottom">
        <span>{module.detail}</span>
        <span className="dashboard-module-open">
          Open module <ArrowRight size={16} />
        </span>
      </div>
    </button>
  );
}

export default function Dashboard({ result, backendOnline, setPage }) {
  const hasAnalysis = result !== null && result !== undefined;

  return (
    <div className="dashboard dashboard-home">
      <PageHeader
        icon={BarChart3}
        title="Forest Intelligence Center"
        description="Your workspace for monitoring forests, analysing satellite imagery and understanding biomass."
      />

      <section className="dashboard-home-hero">
        <div className="dashboard-home-hero-copy">
          <span className="dashboard-home-eyebrow">
            <TreePine size={14} /> SYLVASENSE FOREST INTELLIGENCE
          </span>
          <h2>{hasAnalysis ? "Your forest analysis workspace" : "Understand forests through data."}</h2>
          <p>
            {hasAnalysis
              ? "Your latest analysis is available. Choose a module below to continue exploring the results."
              : "Start with an image or satellite dataset. SylvaSense brings forest observation and analysis tools together in one workspace."}
          </p>
          <button
            type="button"
            className="dashboard-home-primary"
            onClick={() => setPage("image")}
          >
            <Upload size={17} /> Start image analysis <ArrowRight size={16} />
          </button>
        </div>

        <div className="dashboard-home-health">
          <div className="dashboard-home-health-icon">
            <StatusDot status={backendOnline} />
          </div>
          <span>PLATFORM STATUS</span>
          <strong>{backendOnline ? "Operational" : "Currently unavailable"}</strong>
          <small>
            {backendOnline
              ? "Connected processing services are responding."
              : "The interface is available; processing services could not be reached."}
          </small>
        </div>
      </section>

      <section className="dashboard-home-modules">
        <div className="dashboard-home-section-heading">
          <div>
            <span className="dashboard-home-eyebrow">WORKSPACE</span>
            <h2>Explore modules</h2>
            <p>Select a module to open its dedicated workspace.</p>
          </div>
          <span className="dashboard-home-module-count">04 MODULES</span>
        </div>

        <div className="dashboard-home-module-grid">
          {modules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              backendOnline={backendOnline}
              onClick={() => setPage(module.id)}
            />
          ))}
        </div>
      </section>

      <footer className="dashboard-about">
        <div className="dashboard-about-brand">
          <span className="dashboard-about-mark"><TreePine size={20} /></span>
          <div>
            <strong>SylvaSense</strong>
            <span>FOREST INTELLIGENCE PLATFORM</span>
          </div>
        </div>
        <div className="dashboard-about-copy">
          <strong>About SylvaSense</strong>
          <p>
            SylvaSense is a forest-monitoring platform designed to turn Earth observation data
            into useful insights about tree cover, forest change and aboveground biomass.
          </p>
        </div>
        <span className="dashboard-about-note">Observe · Analyse · Understand</span>
      </footer>
    </div>
  );
}
