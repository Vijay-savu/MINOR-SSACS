import { formatDateTime } from "../utils/date";

export default function AlertsPanel({ alerts }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Alert Center</p>
          <h3>Suspicious activity</h3>
        </div>
        <span className="section-count">{alerts.length}</span>
      </div>

      {alerts.length === 0 ? (
        <div className="empty-state">
          <h4>Everything looks normal</h4>
          <p>No suspicious patterns were found in the current live stream.</p>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <article key={alert.id} className={`alert-card ${alert.type}`}>
              <div>
                <h4>{alert.title}</h4>
                <p>{alert.description}</p>
              </div>
              <span>{formatDateTime(alert.timestamp)}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
