import { motion } from "framer-motion";
import { profile, sections } from "@/shared/config/content";
import Sparkle from "@/shared/ui/Sparkle";
import Section from "@/shared/ui/Section";
import ReactLogo from "@/shared/ui/ReactLogo";
import "./About.scss";

const About = () => {
  return (
    <Section
      id="about"
      type={sections.about.eyebrow}
      title={sections.about.title}
      className="about"
    >
      <motion.div
        className="about__body"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <div className="about__text">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="about__paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="about__visual" aria-hidden="true">
          <div className="about__showcase">
            <img
              className="about__photo"
              src="/portrait2-test.png"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="about__react">
              <ReactLogo />
            </span>
            <Sparkle size={20} className="about__sparkle" />
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default About;
