import { useEffect, useState } from "react";
import { getSummary } from "../services/api";
import StatCard from "../components/StatCard";
import CategoryBreakdown from "../components/CategoryBreakdown";

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getSummary()
      .then((data) => {
        if (active) {
          setSummary(data);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Failed to load summary");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div className="page-shell centered">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="page-shell centered error-box">{error}</div>;
  }

  const categoryItems = Object.entries(summary.categoryBreakdown || {})
    .map(([category, amount]) => ({ category, amount: Number(amount) }))
    .filter((item) => item.amount > 0);

  return (
    <div className="page-stack">
      <section className="hero panel">
        <div>
          <p className="brand-kicker">Dashboard</p>
          <h1>Your monthly spending at a glance</h1>
          <p className="hero-copy">
            A simple overview of what you spent, how much remains in budget, and
            where the money went.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          label="Total Expenses"
          value={formatCurrency(summary.totalExpenses)}
          accent="teal"
        />
        <StatCard
          label="This Month"
          value={formatCurrency(summary.thisMonth)}
          accent="blue"
        />
        <StatCard
          label="Today"
          value={formatCurrency(summary.today)}
          accent="amber"
        />
        <StatCard
          label="Monthly Budget"
          value={formatCurrency(summary.monthlyBudget)}
          accent="indigo"
        />
        <StatCard
          label="Remaining Budget"
          value={formatCurrency(summary.remainingBudget)}
          accent={summary.remainingBudget < 0 ? "danger" : "emerald"}
        />
      </section>

      <CategoryBreakdown
        items={
          categoryItems.length > 0
            ? categoryItems
            : [{ category: "No expenses yet", amount: 0 }]
        }
      />
    </div>
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value || 0));
}
