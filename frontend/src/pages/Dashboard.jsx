import {
  Activity,
  Monitor,
  ShieldAlert,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

import StatCard from "../components/dashboard/StatCard";
import RiskChart from "../components/dashboard/RiskChart";
import RecentAlerts from "../components/dashboard/RecentAlerts";
import EndpointStatus from "../components/dashboard/EndpointStatus";

import useDashboard from "../hooks/useDashboard";

function Dashboard() {
  const {
    dashboard,
    telemetry,
    alerts,
    loading,
    error,
    refresh,
  } = useDashboard();

  if (loading) {
    return <Loading message="Loading security dashboard..." />;
  }

  const stats = dashboard || {};

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Monitor endpoint activity, security risks and detected threats."
        action={
          <Button onClick={refresh} variant="secondary">
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        }
      />

      {error && <ErrorMessage message={error} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Scans"
          value={stats.totalScans ?? 0}
          description="Telemetry records received"
          icon={Activity}
          iconColor="text-cyan-400"
        />

        <StatCard
          title="Monitored Endpoints"
          value={stats.totalEndpoints ?? 0}
          description="Endpoints reported by backend"
          icon={Monitor}
          iconColor="text-blue-400"
        />

        <StatCard
          title="Detected Threats"
          value={stats.totalThreats ?? 0}
          description="Suspicious predictions"
          icon={ShieldAlert}
          iconColor="text-red-400"
        />

        <StatCard
          title="High Risk Alerts"
          value={stats.highRiskAlerts ?? 0}
          description="High-risk security alerts"
          icon={AlertTriangle}
          iconColor="text-amber-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RiskChart telemetry={telemetry} />
        <EndpointStatus telemetry={telemetry} />
      </div>

      <RecentAlerts alerts={alerts} />
    </div>
  );
}

export default Dashboard;
