import type { ReactNode } from "react";
import { motion } from "framer-motion";
import cn from "classnames";
import "./Section.scss";

type SectionProps = {
  id: string;
  type: string;
  title: string;
  className?: string;
  children: ReactNode;
};

const Section = ({ id, type, title, className, children }: SectionProps) => {
  return (
    <section id={id} className={cn("section", className)}>
      <div className="section__inner container">
        <motion.div
          className="section__head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section__eyebrow">{type}</span>
          <h2 className="section__title">{title}</h2>
        </motion.div>

        <div className="section__body">{children}</div>
      </div>
    </section>
  );
};

export default Section;
