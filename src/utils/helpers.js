export const CATEGORIES = [
  { name: "Food", color: "#ff6b6b", icon: "🍔" },
  { name: "Travel", color: "#4ecdc4", icon: "✈️" },
  { name: "Shopping", color: "#ffd166", icon: "🛍️" },
  { name: "Bills", color: "#a78bfa", icon: "💡" },
  { name: "Health", color: "#06d6a0", icon: "💊" },
  { name: "Fun", color: "#f472b6", icon: "🎮" },
  { name: "Salary", color: "#38bdf8", icon: "💼" },
  { name: "Other", color: "#94a3b8", icon: "📦" },
];

export const catColor = (name) =>
  CATEGORIES.find((c) => c.name === name)?.color || "#94a3b8";
export const catIcon = (name) =>
  CATEGORIES.find((c) => c.name === name)?.icon || "📦";

export const inr = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);

export const monthKey = (dateStr) => dateStr.slice(0, 7);

export const monthLabel = (key) => {
  const [y, m] = key.split("-");
  return new Date(+y, +m - 1, 1).toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

export const todayStr = () => new Date().toISOString().slice(0, 10);

export function exportCSV(rows) {
  const header = ["Date", "Title", "Category", "Type", "Amount"];
  const lines = rows.map((r) =>
    [r.date, `"${r.title.replace(/"/g, '""')}"`, r.category, r.type, r.amount].join(",")
  );
  const blob = new Blob([[header.join(","), ...lines].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `expenses-${todayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export const seedData = () => {
  const d = (offset) => {
    const dt = new Date();
    dt.setDate(dt.getDate() - offset);
    return dt.toISOString().slice(0, 10);
  };
  return [
    { id: 1, title: "Monthly Salary", amount: 60000, type: "income", category: "Salary", date: d(12) },
    { id: 2, title: "Freelance Project", amount: 12000, type: "income", category: "Other", date: d(6) },
    { id: 3, title: "Biryani Dinner", amount: 450, type: "expense", category: "Food", date: d(10) },
    { id: 4, title: "Train Tickets", amount: 1800, type: "expense", category: "Travel", date: d(9) },
    { id: 5, title: "Sneakers", amount: 3200, type: "expense", category: "Shopping", date: d(8) },
    { id: 6, title: "Electricity Bill", amount: 1450, type: "expense", category: "Bills", date: d(7) },
    { id: 7, title: "Pharmacy", amount: 620, type: "expense", category: "Health", date: d(5) },
    { id: 8, title: "Movie Night", amount: 700, type: "expense", category: "Fun", date: d(4) },
    { id: 9, title: "Groceries", amount: 2100, type: "expense", category: "Food", date: d(3) },
    { id: 10, title: "Cab Rides", amount: 900, type: "expense", category: "Travel", date: d(2) },
    { id: 11, title: "Coffee & Snacks", amount: 380, type: "expense", category: "Food", date: d(1) },
    { id: 12, title: "Internet Bill", amount: 999, type: "expense", category: "Bills", date: d(0) },
  ];
};
