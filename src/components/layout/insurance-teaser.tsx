"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/navigation";

export const INSURANCE_SECTION_ID = "insurance";
const DISMISS_KEY = "insurance-teaser-dismissed";

/**
 * Small card tucked into the right edge below the navbar. It peeks out and
 * slides in on hover/focus; clicking it jumps to the aumi section on
 * the homepage. Hidden while that section is on screen, and dismissible for
 * the rest of the browser session.
 */
/** Classic money box: a box with a coin slot and a coin dropping in. */
function SavingsBoxIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {/* coin */}
      <circle cx="12" cy="4.6" r="2.6" />
      <path d="M12 3.6v2" />
      {/* box */}
      <rect x="3.5" y="9" width="17" height="11.5" rx="2.2" />
      {/* coin slot */}
      <path d="M8.5 12.3h7" strokeWidth={2.4} />
      {/* keyhole */}
      <circle cx="12" cy="16.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InsuranceTeaser() {
  const t = useTranslations("home.partner.teaser");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);

  // Show after hydration (avoids SSR mismatch) unless dismissed this session.
  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    const id = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(id);
  }, []);

  // Hide the teaser while the aumi section itself is visible.
  useEffect(() => {
    const el = document.getElementById(INSURANCE_SECTION_ID);
    if (!el) {
      setSectionInView(false);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setSectionInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  const onHome = pathname === "/";

  return (
    <AnimatePresence>
      {visible && !sectionInView && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          className="fixed right-0 top-24 lg:top-36 z-40"
        >
          {/* Peek: only the icon + a sliver show until hover/focus */}
          <div className="group relative flex items-stretch translate-x-[calc(100%-5.25rem)] hover:translate-x-0 focus-within:translate-x-0 transition-transform duration-300 ease-out">
            <Link
              href={{ pathname: "/", hash: INSURANCE_SECTION_ID }}
              onClick={(e) => {
                if (!onHome) return;
                e.preventDefault();
                document.getElementById(INSURANCE_SECTION_ID)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-4 pl-5 pr-6 py-4 rounded-l-3xl bg-white dark:bg-surface-dark-dim border border-r-0 border-amber-300 dark:border-amber-500/40 shadow-card-hover"
            >
              <span className="relative w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center flex-shrink-0">
                <SavingsBoxIcon className="w-8 h-8 text-amber-950" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-surface-dark-dim animate-pulse" />
              </span>
              <span className="flex flex-col leading-tight whitespace-nowrap">
                <span className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">{t("label")}</span>
                <span className="text-base text-text-muted dark:text-text-dark-muted">{t("hint")}</span>
              </span>
              <ChevronRight className="w-6 h-6 text-amber-500 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button
              type="button"
              onClick={dismiss}
              aria-label={t("close")}
              className="absolute -left-2 -top-2 w-6 h-6 rounded-full bg-gray-700 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
