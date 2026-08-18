export default function StatCard({ label, value, accent = "default" }) {
  return (
    <section className={`stat-card ${accent}`}>
      <p>{label}</p>
      <h3>{value}</h3>
    </section>
  );
}
