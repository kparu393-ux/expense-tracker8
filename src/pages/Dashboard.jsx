import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import StatCard from "../components/StatCard";
import { CategoryPie, IncomeExpenseBar } from "../components/Charts";
import { useExpenses } from "../context/ExpenseContext";
import { inr, monthKey, monthLabel, catIcon } from "../utils/helpers";

export default function Dashboard() {
  const { items, totals } = useExpenses();

  const months = useMemo(() => {
    const set = new Set(items.map((i) => monthKey(i.date)));
    return [...set].sort().reverse();
  }, [items]);

  const [month, setMonth] = useState("all");

  const scoped = useMemo(
    () => (month === "all" ? items : items.filter((i) => monthKey(i.date) === month)),
    [items, month]
  );

  const income = scoped.filter((i) => i.type === "income").reduce((s, i) => s + i.amount, 0);
  const expense = scoped.filter((i) => i.type === "expense").reduce((s, i) => s + i.amount, 0);

  const pie = useMemo(() => {
    const map = {};
    scoped.filter((i) => i.type === "expense").forEach((i) => {
      map[i.category] = (map[i.category] || 0) + i.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [scoped]);

  const recent = [...scoped].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <section className="section">
      <div className="head-row">
        <h2 className="title left">Dashboard</h2>
        <select className="select" value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="all">All time</option>
          {months.map((m) => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
        </select>
      </div>

      <div className="grid3">
        <StatCard key={`i${month}${income}`} label="Income" value={income} icon="💰" tone="green" />
        <StatCard key={`e${month}${expense}`} label="Expenses" value={expense} icon="🔥" tone="red" delay={0.1} />
        <StatCard key={`b${month}${income - expense}`} label="Balance" value={income - expense} icon="🏦" tone="blue" delay={0.2} />
      </div>

      <div className="grid2">
        <motion.div className="glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h3>Expenses by Category</h3>
          <CategoryPie data={pie} />
        </motion.div>
        <motion.div className="glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3>Income vs Expense</h3>
          <IncomeExpenseBar data={[{ name: "Income", value: income }, { name: "Expense", value: expense }]} />
        </motion.div>
      </div>

      <div className="glass">
        <h3>Recent Activity</h3>
        {recent.length === 0 && <p className="empty">Nothing here yet.</p>}
        <ul className="recent">
          {recent.map((r) => (
            <li key={r.id}>
              <span className="ic">{catIcon(r.category)}</span>
              <div>
                <b>{r.title}</b>
                <small>{r.category} • {r.date}</small>
              </div>
              <span className={r.type === "income" ? "amt pos" : "amt neg"}>
                {r.type === "income" ? "+" : "−"}{inr(r.amount)}
              </span>
            </li>
          ))}
        </ul>
        <p className="muted">All-time balance: {inr(totals.balance)}</p>
      </div>
    </section>
  );
}
