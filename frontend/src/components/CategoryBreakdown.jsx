export default function CategoryBreakdown({ items }) {
  const max = Math.max(...items.map((item) => item.amount), 1);

  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Category-wise Spending</h2>
        <p>Spending by category for the current period</p>
      </div>
      <div className="category-list">
        {items.map((item) => (
          <div key={item.category} className="category-row">
            <div className="category-meta">
              <span>{item.category}</span>
              <strong>{formatCurrency(item.amount)}</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(item.amount / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value || 0));
}
