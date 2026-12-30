import { useCallback, useEffect, useState } from "react";
import { getTelemetry } from "../services/telemetryService";

function useTelemetry() {
  const [telemetry, setTelemetry] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTelemetry = useCallback(async () => {
    try {
      setError("");

      const response = await getTelemetry();

      const data = Array.isArray(response)
        ? response
        : response?.telemetry || response?.data || [];

      setTelemetry(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Telemetry fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to fetch telemetry records."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTelemetry();

    const interval = setInterval(fetchTelemetry, 5000);

    return () => clearInterval(interval);
  }, [fetchTelemetry]);

  return {
    telemetry,
    loading,
    error,
    refresh: fetchTelemetry,
  };
}

export default useTelemetry;
