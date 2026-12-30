export const APP_NAME = "AI-EDR";

export const API_REFRESH_INTERVAL = 5000;

export const RISK_LEVELS = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
};

export const ALERT_STATUS = {
  OPEN: "OPEN",
  INVESTIGATING: "INVESTIGATING",
  RESOLVED: "RESOLVED",
};

export const NAVIGATION_LINKS = [
  { name: "Dashboard", path: "/" },
  { name: "Endpoints", path: "/endpoints" },
  { name: "Alerts", path: "/alerts" },
  { name: "Telemetry", path: "/telemetry" },
  { name: "Settings", path: "/settings" },
];

export const getRiskColor = (level) => {
  switch (String(level || "").toUpperCase()) {
    case "HIGH":
    case "SUSPICIOUS":
      return "text-red-400";
    case "MEDIUM":
      return "text-amber-400";
    case "LOW":
    case "NORMAL":
      return "text-emerald-400";
    default:
      return "text-slate-400";
  }
};
