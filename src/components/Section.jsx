import React from "react";
import { motion } from "framer-motion";

export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="site-section">
      <motion.div
        className="section-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="section-title">{title}</h3>
        {subtitle && <div className="section-sub">{subtitle}</div>}
        <div className="section-body">{children}</div>
      </motion.div>
    </section>
  );
}