import { motion } from "framer-motion";

const stack = [
  ["⚛️", "React 18", "Components, hooks, controlled forms"],
  ["🧭", "React Router", "Multi-page SPA navigation"],
  ["📈", "Recharts", "Pie, bar and line charts"],
  ["🧊", "Three.js / R3F", "Interactive 3D scenes"],
  ["🎞️", "Framer Motion", "Smooth animations"],
  ["💾", "localStorage", "Data persists after refresh"],
];

const steps = [
  "Add an income or expense with the form",
  "Filter and search to find anything",
  "Check the Dashboard for the monthly summary",
  "Explore Analytics, including the 3D towers",
  "Export everything to CSV",
];

export default function About() {
  return (
    <section className="section">
      <h2 className="title">About SpendVerse</h2>
      <p className="lead">
        Built for <b>Assignment 8: Expense Tracker</b>, a responsive SPA that covers forms, controlled
        components and charts, wrapped in a 2D + 3D interface.
      </p>

      <div className="grid3">
        {stack.map(([i, t, d], k) => (
          <motion.div
            key={t}
            className="glass feature"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: k * 0.07 }}
          >
            <div className="f-icon">{i}</div>
            <h3>{t}</h3>
            <p>{d}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass">
        <h3>How it works</h3>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
