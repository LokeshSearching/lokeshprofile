import React from "react";
import { motion } from "framer-motion";

const Section = ({ id, title, icon, children }) => (
  <section id={id} className="scroll-mt-24 py-12">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4"
    >
      <div className="flex items-center gap-2 mb-6">
        {icon}
        <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
      </div>
      {children}
    </motion.div>
  </section>
);

export default Section;
