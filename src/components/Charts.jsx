import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Area, AreaChart,
} from "recharts";
import { catColor } from "../utils/helpers";

const tipStyle = {
  background: "#0f0a2a",
  border: "1px solid #5b21b6",
  borderRadius: 12,
  color: "#fff",
};

export function CategoryPie({ data }) {
  if (!data.length) return <p className="empty">No expenses to show yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={65} outerRadius={105} paddingAngle={3} stroke="none">
          {data.map((d) => (
            <Cell key={d.name} fill={catColor(d.name)} />
          ))}
        </Pie>
        <Tooltip contentStyle={tipStyle} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function IncomeExpenseBar({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2e2466" />
        <XAxis dataKey="name" stroke="#a5b4fc" />
        <YAxis stroke="#a5b4fc" />
        <Tooltip contentStyle={tipStyle} cursor={{ fill: "rgba(124,58,237,.15)" }} />
        <Bar dataKey="value" radius={[10, 10, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.name} fill={d.name === "Income" ? "#06d6a0" : "#ff6b6b"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DailyLine({ data }) {
  if (!data.length) return <p className="empty">No expense data yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#2e2466" />
        <XAxis dataKey="day" stroke="#a5b4fc" />
        <YAxis stroke="#a5b4fc" />
        <Tooltip contentStyle={tipStyle} />
        <Area type="monotone" dataKey="amount" stroke="#22d3ee" strokeWidth={3} fill="url(#lg)" />
        <Line type="monotone" dataKey="amount" stroke="#22d3ee" strokeWidth={3} dot={{ r: 4 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
