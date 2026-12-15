import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ExpenseForm from "../components/ExpenseForm";
import { useExpenses } from "../context/ExpenseContext";
import { CATEGORIES, catColor, catIcon, exportCSV, inr } from "../utils/helpers";

export default function Transactions() {
  const { items, deleteItem, resetData, clearAll } = useExpenses();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [type, setType] = useState("all");

  const list = useMemo(
    () =>
      items
        .filter((i) => (cat === "All" ? true : i.category === cat))
        .filter((i) => (type === "all" ? true : i.type === type))
        .filter((i) => i.title.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [items, q, cat, type]
  );

  return (
    <section className="section">
      <h2 className="title left">Transactions</h2>
      <div className="tx-layout">
        <ExpenseForm />
        <div className="glass">
          <div className="filters">
            <input placeholder="🔎 Search title…" value={q} onChange={(e) => setQ(e.target.value)} />
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              <option>All</option>
              {CATEGORIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="actions">
            <button className="btn primary sm" onClick={() => exportCSV(list)} disabled={!list.length}>
              ⬇ Export CSV ({list.length})
            </button>
            <button className="btn ghost sm" onClick={resetData}>Load demo data</button>
            <button
              className="btn danger sm"
              onClick={() => window.confirm("Delete ALL transactions?") && clearAll()}
            >
              Clear all
            </button>
          </div>

          <ul className="tx-list">
            <AnimatePresence>
              {list.map((t) => (
                <motion.li
                  key={t.id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60 }}
                  style={{ borderLeftColor: catColor(t.category) }}
                >
                  <span className="ic">{catIcon(t.category)}</span>
                  <div className="grow">
                    <b>{t.title}</b>
                    <small>{t.category} • {t.date}</small>
                  </div>
                  <span className={t.type === "income" ? "amt pos" : "amt neg"}>
                    {t.type === "income" ? "+" : "−"}{inr(t.amount)}
                  </span>
                  <button className="del" onClick={() => deleteItem(t.id)} aria-label="delete">🗑</button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {list.length === 0 && <p className="empty">No transactions match.</p>}
        </div>
      </div>
    </section>
  );
}
