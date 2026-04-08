export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <main className="content-wrapper">{children}</main>
    </div>
  );
}
