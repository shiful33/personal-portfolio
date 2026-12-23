
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaHeart,
} from "react-icons/fa";
import Logo from "./Logo";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub />, link: "https://github.com/shiful33" },
    {
      icon: <FaLinkedinIn />,
      link: "https://www.linkedin.com/in/shiful-islam-webdeveloper",
    },
    {
      icon: <FaFacebookF />,
      link: "https://facebook.com/your-profile",
    },
    {
      icon: <FaTwitter />,
      link: "https://twitter.com/your-profile",
    },
  ];

  return (
    <footer className="relative isolate w-full overflow-hidden px-6 pt-20 pb-10 transition-colors duration-500 dark:bg-[#1d0120] md:px-20">

      {/* Animated Background Wave */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

        <motion.div
          animate={{ x: [0, -15, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-0 h-[220px] w-full max-w-full opacity-40 dark:opacity-20 sm:h-[280px] md:h-[350px]"
        >
          <svg
            viewBox="0 0 1440 320"
            className="block h-full w-full max-w-full"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#000B69"
              d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </motion.div>
      </div>

      {/* Main Footer Content */}
      <div className="container relative z-10 mx-auto">

        <div className="mb-16 grid grid-cols-1 items-start gap-12 md:grid-cols-3">

          {/* Logo & Bio */}
          <div className="space-y-6">
            <Logo />

            <p className="max-w-xs leading-relaxed text-gray-500 dark:text-gray-400 title-shadow-sm">
              {t("footer_bio")}
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -5,
                    backgroundColor: "#f97316",
                    color: "#fff",
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 shadow-sm transition-all dark:bg-zinc-800 dark:text-gray-300 title-premium"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8">

            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#021b52] dark:text-white title-premium">
                {t("footer_services")}
              </h4>

              <ul className="space-y-4 text-gray-500 dark:text-gray-400 title-premium">
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  Frontend Dev
                </li>
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  MERN Stack
                </li>
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  UI/UX Design
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#021b52] dark:text-white title-premium">
                {t("footer_company")}
              </h4>

              <ul className="space-y-4 text-gray-500 dark:text-gray-400 title-premium">
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  About Me
                </li>
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  Projects
                </li>
                <li className="cursor-pointer transition-colors hover:text-orange-500">
                  Contact
                </li>
              </ul>
            </div>

          </div>

          {/* Hire Me Box */}
          <div className="relative z-20 rounded-[2rem] border border-orange-500/10 bg-orange-500/5 p-8 backdrop-blur-sm dark:bg-orange-500/10 title-shadow-sm">

            <h4 className="mb-4 text-lg font-bold text-[#021b52] dark:text-white title-shadow-sm">
              {t("footer_hire_title")}
            </h4>

            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 title-shadow-sm">
              {t("footer_hire_desc")}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full cursor-pointer rounded-xl bg-orange-500 py-3 font-bold text-white shadow-lg shadow-orange-500/20 title-shadow-sm"
            >
              {t("footer_hire_btn")}
            </motion.button>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="relative z-20 flex flex-col items-center justify-between gap-6 border-t border-gray-200/30 pt-10 dark:border-zinc-800 md:flex-row title-shadow-sm">

          <p className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
            <span>©</span>
            {currentYear}{" "}

            <span className="font-bold text-[#021b52] dark:text-white">
              Shiful Islam.
            </span>{" "}

            {t("footer_all_rights")}
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 title-shadow-sm">
            {t("footer_developed")}{" "}

            <FaHeart className="animate-pulse text-red-500" />

            {t("footer_by")}

            <span className="cursor-pointer pl-1 font-bold text-[#021b52] transition-colors hover:text-orange-500 dark:text-white title-shadow-sm">
              Shiful
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
