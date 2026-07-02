import { Fragment, type CSSProperties } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { process, sections } from "@/shared/config/content";
import Section from "@/shared/ui/Section";
import "./Process.scss";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const Process = () => {
  return (
    <Section
      id="process"
      type={sections.process.eyebrow}
      title={sections.process.title}
      className="process"
    >
      <motion.ol
        className="process__list"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {process.map((step, index) => (
          <Fragment key={step.n}>
            {index > 0 && (
              <motion.li className="process__arrow" variants={item} aria-hidden="true">
                <ArrowRight size={22} />
              </motion.li>
            )}

            <motion.li
              className="process__step"
              variants={item}
              style={{ "--glow-delay": `${index * 0.5}s` } as CSSProperties}
            >
              <span className="process__num">{step.n}</span>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__text">{step.text}</p>
            </motion.li>
          </Fragment>
        ))}
      </motion.ol>
    </Section>
  );
};

export default Process;
