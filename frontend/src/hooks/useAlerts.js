import { useCallback, useEffect, useState } from "react";
import { getAlerts } from "../services/alertService";

function useAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAlerts = useCallback(async () => {
    try {
      setError("");

      const response = await getAlerts();

      const data = Array.isArray(response)
        ? response
        : response?.alerts || response?.data || [];

      setAlerts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Alerts fetch error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to fetch alerts. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlerts();

    const interval = setInterval(fetchAlerts, 5000);

    return () => clearInterval(interval);
  }, [fetchAlerts]);

  return {
    alerts,
    loading,
    error,
    refresh: fetchAlerts,
  };
}

export default useAlerts;
