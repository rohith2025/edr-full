
import { useCallback, useEffect, useState } from "react";
import {
  getDashboard,
} from "../services/dashboardService";
import { getTelemetry } from "../services/telemetryService"
import { getAlerts } from "../services/alertService";

function useDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [telemetry, setTelemetry] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      setError("");

      const [dashboardResponse, telemetryResponse, alertResponse] =
        await Promise.all([
          getDashboard(),
          getTelemetry(),
          getAlerts(),
        ]);

      setDashboard(
        dashboardResponse?.dashboard ||
        dashboardResponse?.data ||
        dashboardResponse
      );

      const telemetryData = Array.isArray(telemetryResponse)
        ? telemetryResponse
        : telemetryResponse?.telemetry ||
          telemetryResponse?.data ||
          [];

      const alertData = Array.isArray(alertResponse)
        ? alertResponse
        : alertResponse?.alerts ||
          alertResponse?.data ||
          [];

      setTelemetry(Array.isArray(telemetryData) ? telemetryData : []);
      setAlerts(Array.isArray(alertData) ? alertData : []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    dashboard,
    telemetry,
    alerts,
    loading,
    error,
    refresh: fetchData,
  };
}

export default useDashboard;
