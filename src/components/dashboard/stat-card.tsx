export function StatCard({ label, value, unit, foot }: { label: string; value: string; unit?: string; foot: string }) {
  return (
    <section className="card">
      <div className="eyebrow">{label}</div>
      <div className="stat-value">{value}<span className="stat-unit">{unit}</span></div>
      <div className="stat-foot">{foot}</div>
    </section>
  );
}
