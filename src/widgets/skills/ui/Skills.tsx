import { motion, type Variants } from "framer-motion";
import {
  Atom,
  Code2,
  Database,
  FlaskConical,
  GraduationCap,
  Languages as LanguagesIcon,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiSass,
  SiHtml5,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiFigma,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { skills, languages, education, sections, testKinds } from "@/shared/config/content";
import Section from "@/shared/ui/Section";
import "./Skills.scss";

const groupIcons: Record<string, LucideIcon> = {
  Языки: Code2,
  Frontend: Atom,
  "Backend / Data": Database,
  Инструменты: Wrench,
};

const skillIcons: Record<string, IconType> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  HTML: SiHtml5,
  "CSS / SCSS": SiSass,
  "Node.js": SiNodedotjs,
  MongoDB: SiMongodb,
  Git: SiGit,
  Figma: SiFigma,
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const Skills = () => {
  return (
    <Section
      id="skills"
      type={sections.skills.eyebrow}
      title={sections.skills.title}
      className="skills"
    >
      <div className="skills__grid">
        <motion.ul
          className="skills__groups"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((group) => {
            const Icon = groupIcons[group.group] ?? Code2;

            return (
              <motion.li key={group.group} className="skills__group" variants={item}>
                <div className="skills__group-head">
                  <span className="skills__group-icon">
                    <Icon size={18} />
                  </span>
                  <h3 className="skills__group-name">{group.group}</h3>
                </div>

                <ul className="skills__list">
                  {group.items.map((skill) => {
                    if (skill === "Тесты") {
                      return (
                        <li
                          key={skill}
                          className="skills__chip skills__chip--tip"
                          tabIndex={0}
                        >
                          <FlaskConical size={15} className="skills__chip-icon" />
                          {skill}
                          <span className="skills__tip" role="tooltip">
                            <span className="skills__tip-title">Виды тестов</span>
                            <ul className="skills__tip-list">
                              {testKinds.map((kind) => (
                                <li key={kind} className="skills__tip-item">
                                  {kind}
                                </li>
                              ))}
                            </ul>
                          </span>
                        </li>
                      );
                    }

                    const SkillIcon = skillIcons[skill];

                    return (
                      <li key={skill} className="skills__chip">
                        {SkillIcon && (
                          <SkillIcon className="skills__chip-icon" size={15} />
                        )}
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </motion.li>
            );
          })}
        </motion.ul>

        <motion.aside
          className="skills__aside"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <div className="skills__block">
            <div className="skills__block-head">
              <LanguagesIcon size={18} />
              <h3 className="skills__block-title">
                {sections.skills.languagesTitle}
              </h3>
            </div>

            <ul className="skills__items">
              {languages.map((language) => (
                <li key={language.name} className="skills__item">
                  <span className="skills__item-name">{language.name}</span>
                  <span className="skills__item-meta">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skills__block">
            <div className="skills__block-head">
              <GraduationCap size={18} />
              <h3 className="skills__block-title">
                {sections.skills.educationTitle}
              </h3>
            </div>

            <ul className="skills__items">
              {education.map((entry) => (
                <li key={entry.place} className="skills__edu">
                  <span className="skills__item-name">{entry.place}</span>
                  <span className="skills__item-detail">{entry.detail}</span>
                  {entry.note && <span className="skills__note">{entry.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
};

export default Skills;
