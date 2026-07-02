import { motion, type Variants } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { profile, contacts } from "@/shared/config/content";
import Button from "@/shared/ui/Button";
import Sparkle from "@/shared/ui/Sparkle";
import "./Hero.scss";

const [roleTop, ...roleRest] = profile.role.split(" ");
const roleBottom = roleRest.join(" ");
const fullName = `${profile.firstName} ${profile.lastName}`;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const Hero = () => {
  return (
    <section id="hero" className="hero ">
      <div className="hero__decor" aria-hidden="true">
        <Sparkle
          size={14}
          className="hero__decor-sparkle hero__decor-sparkle--1"
        />
        <Sparkle
          size={9}
          className="hero__decor-sparkle hero__decor-sparkle--2"
        />
        <Sparkle
          size={18}
          className="hero__decor-sparkle hero__decor-sparkle--3"
        />
        <Sparkle
          size={11}
          className="hero__decor-sparkle hero__decor-sparkle--4"
        />
        <Sparkle
          size={8}
          className="hero__decor-sparkle hero__decor-sparkle--5"
        />
        <Sparkle
          size={15}
          className="hero__decor-sparkle hero__decor-sparkle--6"
        />
      </div>

      <div className="hero__inner container">
        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {profile.available && (
            <motion.span className="hero__status" variants={item}>
              <span className="hero__status-dot" aria-hidden="true" />
              Available for work
            </motion.span>
          )}

          <motion.h1 className="hero__headline" variants={item}>
            <span className="hero__role hero__role--outline">{roleTop}</span>
            <span className="hero__role hero__role--filled">{roleBottom}</span>
          </motion.h1>

          <motion.p className="hero__name" variants={item}>
            {fullName}
          </motion.p>

          <motion.p className="hero__tagline" variants={item}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <Button href="#projects" variant="primary">
              Смотреть проекты
              <ArrowDown size={16} />
            </Button>
            <Button href={contacts.cvPath} variant="ghost" download>
              Скачать CV
              <Download size={16} />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className="hero__glow" aria-hidden="true" />

          <div className="hero__ring-layer">
            <svg
              className="hero__ring"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="heroRing"
                  x1="0"
                  y1="0"
                  x2="100"
                  y2="100"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="0.5" stopColor="#8a8a92" stopOpacity="0.4" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="47"
                stroke="url(#heroRing)"
                strokeWidth="0.5"
              />
              <path
                d="M19.8 14 A47 47 0 0 1 80.2 14"
                stroke="#ffffff"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>

            <Sparkle size={30} className="hero__sparkle hero__sparkle--a" />
            <Sparkle size={18} className="hero__sparkle hero__sparkle--b" />
          </div>
          <div className="hero__portrait-wrapper">
            <img
              className="hero__portrait"
              src="/portrait.png"
              alt={`Портрет — ${fullName}`}
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
