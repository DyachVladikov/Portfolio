import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Github, Mail, Send } from "lucide-react";
import { contacts, sections } from "@/shared/config/content";
import Section from "@/shared/ui/Section";
import "./Contact.scss";

const links = [
  {
    label: "Email",
    value: contacts.email,
    href: `mailto:${contacts.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "Telegram",
    value: contacts.telegram,
    href: contacts.telegramUrl,
    Icon: Send,
    external: true,
  },
  {
    label: "GitHub",
    value: contacts.github.replace(/^https?:\/\//, ""),
    href: contacts.github,
    Icon: Github,
    external: true,
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const Contact = () => {
  return (
    <Section
      id="contact"
      type={sections.contact.eyebrow}
      title={sections.contact.title}
      className="contact"
    >
      <motion.p
        className="contact__lead"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {sections.contact.text}
      </motion.p>

      <motion.ul
        className="contact__list"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {links.map(({ label, value, href, Icon, external }) => (
          <motion.li key={label} className="contact__item" variants={item}>
            <a
              className="contact__card"
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <span className="contact__icon">
                <Icon size={20} />
              </span>
              <span className="contact__info">
                <span className="contact__label">{label}</span>
                <span className="contact__value">{value}</span>
              </span>
              <ArrowUpRight className="contact__arrow" size={18} />
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
};

export default Contact;
