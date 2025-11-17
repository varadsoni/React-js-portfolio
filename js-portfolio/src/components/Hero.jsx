import React from "react";
import { motion } from "framer-motion";
import ModelViewer from "./ModelViewer";

export default function Hero() {
  return (
    <section className="hero-outer">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="eyebrow">Hi, I’m</div>
          <h1 className="hero-title">Varad Soni</h1>
          <p className="hero-sub">
            Full Stack Developer specializing in Next.js, React, and fast API architecture.
          </p>
          <div className="hero-ctas">
            <a className="btn primary" href="#courses">Courses</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-canvas-wrap"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.12 }}
        >
          <ModelViewer />
        </motion.div>
      </div>
    </section>
  );
}