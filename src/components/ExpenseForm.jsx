import { useState } from "react";
import { CATEGORIES, todayStr } from "../utils/helpers";
import { useExpenses } from "../context/ExpenseContext";

const empty = { title: "", amount: "", type: "expense", category: "Food", date: todayStr() };

export default function ExpenseForm() {
  const { addItem } = useExpenses();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Please enter a title");
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return setError("Enter an amount greater than 0");
    setError("");
    addItem({ ...form, title: form.title.trim(), amount: amt });
    setForm({ ...empty, type: form.type, date: form.date });
  };

  return (
    <form className="glass form" onSubmit={submit}>
      <h3>Add Transaction</h3>
      <div className="toggle">
        <button
          type="button"
          className={form.type === "expense" ? "on exp" : ""}
          onClick={() => setForm({ ...form, type: "expense" })}
        >
          − Expense
        </button>
        <button
          type="button"
          className={form.type === "income" ? "on inc" : ""}
          onClick={() => setForm({ ...form, type: "income" })}
        >
          + Income
        </button>
      </div>
      <label>
        Title
        <input value={form.title} onChange={set("title")} placeholder="e.g. Pizza night" />
      </label>
      <div className="row">
        <label>
          Amount (₹)
          <input type="number" min="0" value={form.amount} onChange={set("amount")} placeholder="0" />
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={set("date")} />
        </label>
      </div>
      <label>
        Category
        <select value={form.category} onChange={set("category")}>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.icon} {c.name}
            </option>
          ))}
        </select>
      </label>
      {error && <p className="err">{error}</p>}
      <button className="btn primary" type="submit">
        Add Transaction
      </button>
    </form>
  );
}
