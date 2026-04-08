import { useEffect, useMemo, useState } from "react";
import AlertsPanel from "../components/AlertsPanel";
import Layout from "../components/Layout";
import LoadingScreen from "../components/LoadingScreen";
import LogsTable from "../components/LogsTable";
import StatCard from "../components/StatCard";
import SystemStatus from "../components/SystemStatus";
import ThemeToggle from "../components/ThemeToggle";
import UserManagement from "../components/UserManagement";
import { useAuth } from "../context/AuthContext";
import { subscribeToLogs } from "../services/logService";
import { addUser, deleteUser, subscribeToUsers } from "../services/userService";
import { exportLogsToCsv } from "../utils/csv";
import { getAlerts, getDashboardStats, getFilteredLogs, getLastEvent } from "../utils/logs";

export default function DashboardPage() {
  const { currentUser, logoutAdmin } = useAuth();
  const [logs, setLogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [logsLoading, setLogsLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");
  const [isSubmittingUser, setIsSubmittingUser] = useState(false);
  const [filters, setFilters] = useState({
    deniedOnly: false,
    todayOnly: false,
    searchTerm: ""
  });

  useEffect(() => {
    // Firestore listeners keep the dashboard live without manual refreshes.
    const unsubscribeLogs = subscribeToLogs(
      (snapshotLogs) => {
        setLogs(snapshotLogs);
        setLogsLoading(false);
      },
      (error) => {
        setDashboardError(error.message || "Unable to load access logs.");
        setLogsLoading(false);
      }
    );

    const unsubscribeUsers = subscribeToUsers(
      (snapshotUsers) => {
        setUsers(snapshotUsers);
        setUsersLoading(false);
      },
      (error) => {
        setDashboardError(error.message || "Unable to load users.");
        setUsersLoading(false);
      }
    );

    return () => {
      unsubscribeLogs();
      unsubscribeUsers();
    };
  }, []);

  const filteredLogs = useMemo(() => getFilteredLogs(logs, filters), [logs, filters]);
  const stats = useMemo(() => getDashboardStats(logs), [logs]);
  const alerts = useMemo(() => getAlerts(logs), [logs]);
  const lastEvent = useMemo(() => getLastEvent(logs), [logs]);

  const handleFilterChange = (field, value) => {
    setFilters((current) => ({
      ...current,
      [field]: value
    }));
  };

  const handleAddUser = async (userData) => {
    const duplicateUser = users.find(
      (user) =>
        user.userId === userData.userId ||
        user.nfcId === userData.nfcId ||
        user.deviceId === userData.deviceId
    );

    if (duplicateUser) {
      throw new Error("User ID, NFC ID, or device ID already exists in the registry.");
    }

    setIsSubmittingUser(true);

    try {
      await addUser(userData);
    } finally {
      setIsSubmittingUser(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    await deleteUser(userId);
  };

  const handleLogout = async () => {
    await logoutAdmin();
  };

  if (logsLoading && usersLoading) {
    return <LoadingScreen message="Syncing your access control dashboard..." />;
  }

  return (
    <Layout>
      <section className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h1>Adaptive Multi-Factor Smart Access Control System</h1>
            <p className="hero-copy">
              Signed in as {currentUser?.email || "administrator"}.
              {dashboardError ? ` ${dashboardError}` : " Monitoring live door activity in real time."}
            </p>
          </div>

          <div className="header-actions">
            <ThemeToggle />
            <button type="button" className="secondary-button" onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </header>

        <div className="stats-grid">
          <StatCard title="Total entries today" value={stats.totalEntriesToday} tone="neutral" />
          <StatCard title="Successful logins" value={stats.successfulLogins} tone="success" />
          <StatCard title="Failed attempts" value={stats.failedAttempts} tone="danger" />
        </div>

        <SystemStatus isLive={!logsLoading} lastEvent={lastEvent} />

        <div className="dashboard-grid">
          <AlertsPanel alerts={alerts} />
          <UserManagement
            users={users}
            onAddUser={handleAddUser}
            onDeleteUser={handleDeleteUser}
            isLoading={usersLoading}
            isSubmitting={isSubmittingUser}
          />
        </div>

        <LogsTable
          logs={filteredLogs}
          filters={filters}
          onFilterChange={handleFilterChange}
          onExport={() => exportLogsToCsv(filteredLogs)}
          isLoading={logsLoading}
        />
      </section>
    </Layout>
  );
}
