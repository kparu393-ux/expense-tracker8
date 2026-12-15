import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { seedData } from "../utils/helpers";

const Ctx = createContext(null);
const KEY = "spendverse_transactions_v1";

export function ExpenseProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      /* ignore */
    }
    return seedData();
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) =>
    setItems((prev) => [{ ...item, id: Date.now() }, ...prev]);
  const deleteItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const resetData = () => setItems(seedData());
  const clearAll = () => setItems([]);

  const totals = useMemo(() => {
    const income = items.filter((i) => i.type === "income").reduce((s, i) => s + i.amount, 0);
    const expense = items.filter((i) => i.type === "expense").reduce((s, i) => s + i.amount, 0);
    return { income, expense, balance: income - expense };
  }, [items]);

  return (
    <Ctx.Provider value={{ items, addItem, deleteItem, resetData, clearAll, totals }}>
      {children}
    </Ctx.Provider>
  );
}

export const useExpenses = () => useContext(Ctx);
