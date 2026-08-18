import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  categories,
  createExpense,
  getExpense,
  updateExpense,
} from "../services/api";

const emptyForm = {
  title: "",
  description: "",
  amount: "",
  category: "FOOD",
  expenseDate: new Date().toISOString().slice(0, 10),
};

export default function ExpenseFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    let active = true;
    setLoading(true);

    getExpense(id)
      .then((data) => {
        if (active) {
          setForm({
            title: data.title || "",
            description: data.description || "",
            amount: data.amount || "",
            category: data.category || "FOOD",
            expenseDate:
              data.expenseDate || new Date().toISOString().slice(0, 10),
          });
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Failed to load expense");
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
  }, [id, isEditMode]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setFieldErrors({});

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      amount: form.amount === "" ? null : Number(form.amount),
      category: form.category,
      expenseDate: form.expenseDate,
    };

    try {
      if (isEditMode) {
        await updateExpense(id, payload);
      } else {
        await createExpense(payload);
      }
      navigate("/expenses");
    } catch (requestError) {
      setError(requestError.message || "Save failed");
      if (requestError.payload?.fieldErrors) {
        setFieldErrors(requestError.payload.fieldErrors);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="page-shell centered">Loading form...</div>;
  }

  return (
    <div className="page-stack">
      <section className="panel form-panel">
        <div className="section-heading">
          <div>
            <p className="brand-kicker">Expense</p>
            <h1>{isEditMode ? "Edit Expense" : "Add Expense"}</h1>
          </div>
          <Link to="/expenses" className="secondary-button link-button">
            Back
          </Link>
        </div>

        {error ? <div className="error-box">{error}</div> : null}

        <form className="form grid-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
            />
            {fieldErrors.title ? (
              <span className="field-error">{fieldErrors.title}</span>
            ) : null}
          </label>
          <label>
            Description
            <textarea
              rows="4"
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
            />
          </label>
          <label>
            Amount
            <input
              type="number"
              step="0.01"
              value={form.amount}
              onChange={(event) => updateField("amount", event.target.value)}
            />
            {fieldErrors.amount ? (
              <span className="field-error">{fieldErrors.amount}</span>
            ) : null}
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {fieldErrors.category ? (
              <span className="field-error">{fieldErrors.category}</span>
            ) : null}
          </label>
          <label>
            Date
            <input
              type="date"
              value={form.expenseDate}
              onChange={(event) =>
                updateField("expenseDate", event.target.value)
              }
            />
            {fieldErrors.expenseDate ? (
              <span className="field-error">{fieldErrors.expenseDate}</span>
            ) : null}
          </label>
          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save"}
          </button>
        </form>
      </section>
    </div>
  );
}
