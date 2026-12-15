import { Suspense, lazy, useMemo } from "react";
import { CategoryPie, DailyLine } from "../components/Charts";
import { useExpenses } from "../context/ExpenseContext";
import { inr } from "../utils/helpers";

const Bars3D = lazy(() => import("../components/Bars3D"));

export default function Analytics() {
  const { items } = useExpenses();

  const expenses = items.filter((i) => i.type === "expense");

  const daily = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.date] = (map[e.date] || 0) + e.amount;
    });
    return Object.keys(map)
      .sort()
      .map((d) => ({ day: d.slice(5), amount: map[d] }));
  }, [items]);

  const byCat = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [items]);

  const bars3d = byCat.slice(0, 6).map((c) => ({
    label: c.name,
    value: c.value,
    amount: inr(c.value),
    color: {
      Food: "#ff6b6b", Travel: "#4ecdc4", Shopping: "#ffd166", Bills: "#a78bfa",
      Health: "#06d6a0", Fun: "#f472b6", Other: "#94a3b8",
    }[c.name] || "#94a3b8",
  }));

  const top = byCat[0];
  const avg = daily.length ? daily.reduce((s, d) => s + d.amount, 0) / daily.length : 0;

  return (
    <section className="section">
      <h2 className="title left">Analytics</h2>

      <div className="grid3 insights">
        <div className="glass mini"><p>Top category</p><h3>{top ? top.name : "—"}</h3></div>
        <div className="glass mini"><p>Avg. spend / active day</p><h3>{inr(Math.round(avg))}</h3></div>
        <div className="glass mini"><p>Active days</p><h3>{daily.length}</h3></div>
      </div>

      <div className="glass">
        <h3>3D Category Towers <small className="muted">(drag to rotate · scroll to zoom)</small></h3>
        <div className="canvas-box">
          {bars3d.length ? (
            <Suspense fallback={<div className="loader">Loading 3D…</div>}>
              <Bars3D data={bars3d} />
            </Suspense>
          ) : (
            <p className="empty">Add some expenses to see the towers rise.</p>
          )}
        </div>
      </div>

      <div className="grid2">
        <div className="glass">
          <h3>Per-day Expense Trend</h3>
          <DailyLine data={daily} />
        </div>
        <div className="glass">
          <h3>Category Split</h3>
          <CategoryPie data={byCat} />
        </div>
      </div>
    </section>
  );
}
