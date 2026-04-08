import { formatDateTime } from "./date";

export function exportLogsToCsv(logs) {
  const rows = [
    ["User ID", "Timestamp", "Status", "Reason"],
    ...logs.map((log) => [log.userId, formatDateTime(log.timestamp), log.status, log.reason])
  ];

  const csv = rows
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `access-logs-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
