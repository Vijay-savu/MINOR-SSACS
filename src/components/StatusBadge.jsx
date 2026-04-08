export default function StatusBadge({ status }) {
  const badgeClass = status === "GRANTED" ? "badge success" : "badge danger";

  return <span className={badgeClass}>{status}</span>;
}
