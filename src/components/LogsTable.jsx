import StatusBadge from "./StatusBadge";
import { formatDateTime } from "../utils/date";

export default function LogsTable({
  logs,
  filters,
  onFilterChange,
  onExport,
  isLoading
}) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Access Logs</p>
          <h3>Real-time event stream</h3>
        </div>
        <button type="button" className="secondary-button" onClick={onExport}>
          Export CSV
        </button>
      </div>

      <div className="filters-row">
        <label className="search-field">
          <span>Search</span>
          <input
            type="search"
            placeholder="Filter by user, reason, or status"
            value={filters.searchTerm}
            onChange={(event) => onFilterChange("searchTerm", event.target.value)}
          />
        </label>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={filters.deniedOnly}
            onChange={(event) => onFilterChange("deniedOnly", event.target.checked)}
          />
          <span>Show denied only</span>
        </label>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={filters.todayOnly}
            onChange={(event) => onFilterChange("todayOnly", event.target.checked)}
          />
          <span>Show today only</span>
        </label>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Timestamp</th>
              <th>Status</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {!isLoading && logs.length === 0 ? (
              <tr>
                <td colSpan="4">
                  <div className="empty-state compact">
                    <h4>No logs match the current filters</h4>
                    <p>Try clearing a filter or wait for new events from the ESP32 device layer.</p>
                  </div>
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id}>
                  <td>{log.userId}</td>
                  <td>{formatDateTime(log.timestamp)}</td>
                  <td>
                    <StatusBadge status={log.status} />
                  </td>
                  <td>{log.reason}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
