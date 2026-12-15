import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { inr } from "../utils/helpers";

function useCount(target) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const from = 0;
    const tick = (t) => {
      const p = Math.min((t - start) / 900, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(from + (target - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export default function StatCard({ label, value, icon, tone, delay = 0 }) {
  const shown = useCount(value);
  return (
    <motion.div
      className={`stat ${tone}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
    >
      <div className="stat-icon">{icon}</div>
      <p>{label}</p>
      <h3>{inr(Math.round(shown))}</h3>
    </motion.div>
  );
}
