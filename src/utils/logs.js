import { isNightTime, isToday, parseTimestamp } from "./date";

export function getDashboardStats(logs) {
  const todayLogs = logs.filter((log) => isToday(log.timestamp));
  const successfulLogins = todayLogs.filter((log) => log.status === "GRANTED").length;
  const failedAttempts = todayLogs.filter((log) => log.status === "DENIED").length;

  return {
    totalEntriesToday: todayLogs.length,
    successfulLogins,
    failedAttempts
  };
}

export function getFilteredLogs(logs, filters) {
  return logs.filter((log) => {
    if (filters.deniedOnly && log.status !== "DENIED") {
      return false;
    }

    if (filters.todayOnly && !isToday(log.timestamp)) {
      return false;
    }

    if (filters.searchTerm) {
      const needle = filters.searchTerm.toLowerCase();
      const haystack = `${log.userId} ${log.reason} ${log.status}`.toLowerCase();

      if (!haystack.includes(needle)) {
        return false;
      }
    }

    return true;
  });
}

export function getAlerts(logs) {
  const alerts = [];
  const deniedAttemptsByUser = new Map();

  logs.forEach((log) => {
    if (log.status === "DENIED" && isToday(log.timestamp)) {
      deniedAttemptsByUser.set(log.userId, (deniedAttemptsByUser.get(log.userId) || 0) + 1);
    }

    if (isNightTime(log.timestamp) || log.reason === "High Risk") {
      alerts.push({
        id: `risk-${log.id}`,
        type: "danger",
        title: "High-risk access detected",
        description: `${log.userId} attempted access at an unusual hour.`,
        timestamp: log.timestamp
      });
    }
  });

  deniedAttemptsByUser.forEach((attempts, userId) => {
    if (attempts >= 3) {
      alerts.push({
        id: `denied-${userId}`,
        type: "warning",
        title: "Multiple failed attempts",
        description: `${userId} recorded ${attempts} denied access attempts today.`,
        timestamp: new Date().toISOString()
      });
    }
  });

  return alerts
    .sort((a, b) => {
      const aDate = parseTimestamp(a.timestamp)?.getTime() || 0;
      const bDate = parseTimestamp(b.timestamp)?.getTime() || 0;
      return bDate - aDate;
    })
    .slice(0, 6);
}

export function getLastEvent(logs) {
  return logs[0] || null;
}
