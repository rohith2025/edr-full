export const getRiskLevel = (score) => {
  const riskScore = Number(score);

  if (!Number.isFinite(riskScore)) {
    return "UNKNOWN";
  }

  if (riskScore >= 70) {
    return "HIGH";
  }

  if (riskScore >= 31) {
    return "MEDIUM";
  }

  return "LOW";
};

export const getRiskColor = (level) => {
  switch (String(level || "").toUpperCase()) {
    case "HIGH":
    case "SUSPICIOUS":
      return "text-red-700";

    case "MEDIUM":
      return "text-amber-700";

    case "LOW":
    case "NORMAL":
      return "text-emerald-400";

    default:
      return "text-slate-600";
  }
};

export const getRiskBackground = (level) => {
  switch (String(level || "").toUpperCase()) {
    case "HIGH":
    case "SUSPICIOUS":
      return "bg-red-500/10 border-red-500/20 text-red-700";

    case "MEDIUM":
      return "bg-amber-500/10 border-amber-500/20 text-amber-700";

    case "LOW":
    case "NORMAL":
      return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";

    default:
      return "bg-slate-500/10 border-slate-500/20 text-slate-600";
  }
};

export const getRiskDescription = (level) => {
  switch (String(level || "").toUpperCase()) {
    case "HIGH":
      return "High risk activity detected";

    case "MEDIUM":
      return "Moderate risk activity detected";

    case "LOW":
      return "Low risk activity";

    default:
      return "Risk level unavailable";
  }
};

export const isHighRisk = (score) => {
  return Number.isFinite(Number(score)) && Number(score) >= 70;
};

export const isMediumRisk = (score) => {
  const value = Number(score);

  return Number.isFinite(value) && value >= 31 && value < 70;
};

export const isLowRisk = (score) => {
  return Number.isFinite(Number(score)) && Number(score) < 31 && Number(score) >= 0;
};
