export default function LoadingScreen({ message = "Loading..." }) {
  return (
    <div className="app-shell centered-shell">
      <div className="loading-card">
        <div className="spinner" />
        <p>{message}</p>
      </div>
    </div>
  );
}
