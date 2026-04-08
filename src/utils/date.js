export function parseTimestamp(timestampValue) {
  if (!timestampValue) {
    return null;
  }

  if (timestampValue?.seconds) {
    return new Date(timestampValue.seconds * 1000);
  }

  const parsedDate = new Date(timestampValue);
  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

export function formatDateTime(timestampValue) {
  const date = parseTimestamp(timestampValue);

  if (!date) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export function isToday(timestampValue) {
  const date = parseTimestamp(timestampValue);

  if (!date) {
    return false;
  }

  const now = new Date();

  return (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

export function isNightTime(timestampValue) {
  const date = parseTimestamp(timestampValue);

  if (!date) {
    return false;
  }

  const hour = date.getHours();
  return hour >= 22 || hour < 6;
}
