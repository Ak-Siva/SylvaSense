import React from "react";
import {
  ArrowRight,
  BrainCircuit,
  Layers3,
  ScanSearch,
  Satellite,
  TreePine,
} from "lucide-react";
import StatusDot from "../components/StatusDot";

const modules = [
  {
    id: "image",
    title: "Image Analysis",
    description: "Detect individual trees, map canopy crowns and estimate aboveground biomass from forest imagery.",
    detail: "TREE DETECTION · CANOPY · BIOMASS",
    icon: ScanSearch,
  },
  {
    id: "satellite",
    title: "Satellite Intelligence",
    description: "Explore satellite observations, spectral information and supported remote-sensing datasets.",
    detail: "SENTINEL · SPECTRAL · SAR",
    icon: Satellite,
  },
  {
    id: "change",
    title: "Change Detection",
    description: "Compare forest observations and identify changes in vegetation cover over time.",
    detail: "FOREST CHANGE · COMPARISON",
    icon: Layers3,
  },
  {
    id: "forecast",
    title: "AGB Forecast",
    description: "View aboveground biomass estimates and explore forecasting outputs for forest locations.",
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
        <span className="dashboard-module-icon"><Icon size={23} /></span>
        <span className={`dashboard-module-status ${backendOnline ? "available" : "offline"}`}>
          <span />
          {backendOnline ? "AVAILABLE" : "SERVICE OFFLINE"}
        </span>
      </div>
      <div className="dashboard-module-copy">
        <h2>{module.title}</h2>
        <p>{module.description}</p>
      </div>
      <div className="dashboard-module-bottom">
        <span>{module.detail}</span>
        <span className="dashboard-module-open">Explore module <ArrowRight size={16} /></span>
      </div>
    </button>
  );
}

export default function Dashboard({ backendOnline, setPage }) {
  return (
    <div className="dashboard dashboard-home">
      <section className="dashboard-home-modules" aria-labelledby="module-heading">
        <div className="dashboard-home-section-heading">
          <div>
            <span className="dashboard-home-eyebrow">FOREST MONITORING WORKSPACE</span>
            <h1 id="module-heading">Explore SylvaSense</h1>
            <p>Choose a workspace to begin.</p>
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
          <span className="dashboard-about-mark"><TreePine size={21} /></span>
          <div>
            <strong>SylvaSense</strong>
            <span>FOREST INTELLIGENCE PLATFORM</span>
          </div>
        </div>
        <div className="dashboard-about-copy">
          <strong>About SylvaSense</strong>
          <p>
            SylvaSense is designed to turn multi-source Earth observation data into
            practical forest insights. It brings together optical satellite imagery
            such as Sentinel-2 and Landsat, radar observations from Sentinel-1, and
            LiDAR data where available to support tree and canopy detection,
            crown mapping, and geospatial exports. The platform aims to estimate
            aboveground biomass, support forest carbon assessment, compare forest
            conditions over time, and highlight possible deforestation or forest
            degradation. Its goal is to make forest structure, condition and change
            easier to explore through a clear map-based workspace and analysis reports.
          </p>
        </div>
        <div className="dashboard-about-status">
          <StatusDot status={backendOnline} />
          <span>{backendOnline ? "Services operational" : "Services unavailable"}</span>
        </div>
      </footer>
    </div>
  );
}
