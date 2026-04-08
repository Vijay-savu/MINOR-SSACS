import { formatDateTime } from "../utils/date";

export default function SystemStatus({ isLive, lastEvent }) {
  return (
    <section className="panel system-status-panel">
      <div className="system-status-header">
        <div>
          <p className="eyebrow">System Status</p>
          <h3>Door monitoring network</h3>
        </div>
        <span className={`live-pill ${isLive ? "active" : "inactive"}`}>
          <span className="live-dot" />
          {isLive ? "Active" : "Inactive"}
        </span>
      </div>
      <p className="muted-text">
        {lastEvent
          ? `Last access event: ${formatDateTime(lastEvent.timestamp)}`
          : "No access logs have been received yet."}
      </p>
    </section>
  );
}
