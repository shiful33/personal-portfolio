import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaRobot } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiDownload } from "react-icons/hi";
import heroImg from "../assets/heroImg.png";
import { useTranslation } from "react-i18next";
import Typewriter from "typewriter-effect";

const Hero = () => {
  const { t, i18n } = useTranslation();

  const titles = [
    t("hero_role_frontend"),
    t("hero_role_mern"),
    t("hero_role_fullstack"),
    "AI Automation & Bug Rescue",
  ];

  const [index, setIndex] = useState(0);
  const isArabic = i18n.language === "ar";

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [titles.length]);

  const socials = [
    { icon: <FaGithub />, link: "https://github.com/shiful33", label: "GitHub" },
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/shiful-islam-webdeveloper",
      label: "LinkedIn",
    },
    { icon: <FaXTwitter />, link: "https://x.com/PiousO_B", label: "X" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 md:px-16 lg:px-24 pt-28 pb-16 overflow-hidden bg-[#fffaf6] dark:bg-[#120010] transition-colors duration-300"
    >
      {/* Subtle static ambient glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="container relative z-10 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          dir={isArabic ? "rtl" : "ltr"}
          className={`lg:col-span-7 ${isArabic ? "text-right" : "text-left"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full text-xs font-semibold bg-orange-500/10 text-white-200 dark:text-orange-400 border border-orange-500/20  title-shadow-sm">
            <FaRobot className="text-2xl text-white title-shadow-md" />
            <span>{t("hero_welcome")}</span>
          </div>

          <h1 className="text-4xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 title-premium">
            {t("hero_hello")}{" "}
            <span className="text-[#ff6900] underline decoration-orange-500/40 decoration-4 underline-offset-8">
              {t("hero_name_only")}
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-2.5 text-xl sm:text-2xl lg:text-2xl font-bold text-slate-600 dark:text-zinc-300 mb-6 min-h-[2.5rem] title-premium">
            <span>{t("hero_passionate")}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={titles[index]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-[#ff6900]"
              >
                {titles[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Clean compact code snippet */}
          <div className="max-w-xl rounded-2xl bg-zinc-950 text-zinc-200 border border-white/10 shadow-xl overflow-hidden mb-8 font-mono text-sm">
            <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/10 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span>shiful.config.js</span>
            </div>
            <div className="p-4 leading-relaxed">
              <span className="text-purple-400">const</span>{" "}
              <span className="text-sky-400">focus</span> ={" "}
              <span className="text-orange-400">"</span>
              <Typewriter
                key={i18n.language}
                options={{
                  strings: [t("hero_desc")],
                  autoStart: true,
                  loop: false,
                  delay: 28,
                  cursor: "|",
                  wrapperClassName: "inline",
                }}
              />
              <span className="text-orange-400">"</span>;
            </div>
          </div>

          {/* Actions + Socials */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/8801711037548"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl font-bold text-white bg-[#ff6900] hover:bg-orange-600 transition shadow-lg shadow-orange-500/25"
            >
              {t("hero_talk")}
            </a>

            <a
              href="/Shiful_Resume.pdf"
              download="Shiful_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold border border-orange-500/50 text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white transition"
            >
              {t("hero_cv")}
              <HiDownload className="text-xl" />
            </a>

            <div className="flex items-center gap-2 ml-1">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-11 h-11 rounded-xl flex items-center justify-center bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-white/10 hover:bg-[#ff6900] hover:text-white hover:border-[#ff6900] transition text-lg"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Clean Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="relative w-72 sm:w-88 lg:w-[390px] aspect-[4/4.6] rounded-3xl overflow-hidden border border-orange-500/20 bg-gradient-to-b from-orange-500/10 to-transparent shadow-2xl">
            <img
              src={heroImg}
              alt="Shiful"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Single clean stat badge */}
          <div className="hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur border border-slate-200 dark:border-white/10 shadow-xl absolute -bottom-5 left-4 lg:left-2">
            <div className="w-11 h-11 rounded-xl bg-[#ff6900] text-white font-extrabold flex items-center justify-center text-base">
              3+
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Years Experience
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-400">
                Web · AI · Bug Fixes
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;