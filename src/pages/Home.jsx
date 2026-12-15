import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useExpenses } from "../context/ExpenseContext";
import { inr } from "../utils/helpers";

const HeroScene = lazy(() => import("../components/HeroScene"));

const features = [
  { icon: "➕", title: "Add & Delete", text: "Record income and expenses in seconds, remove them just as fast." },
  { icon: "🗓️", title: "Monthly Summary", text: "See exactly where each month's money went." },
  { icon: "🏷️", title: "Category Filter", text: "Slice your spending by category, search by title." },
  { icon: "📊", title: "Live Charts", text: "Pie, bar and line charts that update instantly." },
  { icon: "📤", title: "Export CSV", text: "Take your data to Excel or Sheets with one click." },
  { icon: "💾", title: "Saved Locally", text: "Everything persists in your browser's localStorage." },
];

export default function Home() {
  const { totals } = useExpenses();
  return (
    <>
      <section className="hero">
        <div className="hero-3d">
          <Suspense fallback={<div className="loader">Loading 3D…</div>}>
            <HeroScene />
          </Suspense>
        </div>
        <div className="hero-text">
          <motion.span className="pill" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            ✨ Your money, in another dimension
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            Track every rupee.
            <br />
            <span className="grad">Own your future.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            A responsive expense tracker with live charts, smart filters and CSV export. Current balance:{" "}
            <b>{inr(totals.balance)}</b>
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <Link to="/dashboard" className="btn primary">Open Dashboard →</Link>
            <Link to="/transactions" className="btn ghost">Add Transaction</Link>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <h2 className="title">Everything you need</h2>
        <div className="grid3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="glass feature"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="f-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
