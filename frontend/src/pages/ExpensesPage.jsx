import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categories, deleteExpense, getExpenses } from "../services/api";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getExpenses({ search, category })
      .then((data) => {
        if (active) {
          setExpenses(data);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Failed to load expenses");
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
  }, [search, category]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this expense?")) {
      return;
    }

    try {
      await deleteExpense(id);
      setExpenses((current) => current.filter((expense) => expense.id !== id));
    } catch (requestError) {
      setActionError(requestError.message || "Delete failed");
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setSearch(searchInput.trim());
  }

  if (loading) {
    return <div className="page-shell centered">Loading expenses...</div>;
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="brand-kicker">Expenses</p>
            <h1>All expenses</h1>
          </div>
          <Link to="/expenses/new" className="primary-button link-button">
            Add Expense
          </Link>
        </div>

        <form className="filters" onSubmit={handleSearchSubmit}>
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search title or description"
          />
          <button type="submit" className="secondary-button">
            Search
          </button>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </form>

        {error ? <div className="error-box">{error}</div> : null}
        {actionError ? <div className="error-box">{actionError}</div> : null}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No expenses found
                  </td>
                </tr>
              ) : (
                expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.expenseDate}</td>
                    <td>
                      <strong>{expense.title}</strong>
                      <p className="cell-subtext">
                        {expense.description || "-"}
                      </p>
                    </td>
                    <td>{expense.category}</td>
                    <td>{formatCurrency(expense.amount)}</td>
                    <td className="actions-cell">
                      <Link
                        to={`/expenses/${expense.id}/edit`}
                        className="text-button"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="text-button danger"
                        onClick={() => handleDelete(expense.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value || 0));
}
