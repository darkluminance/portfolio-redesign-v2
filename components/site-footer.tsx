"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { LakesideFooter } from "./home/lakeside-footer";
import styles from "./home/lakeside-footer.module.css";

function currentYear() {
  return new Date().getFullYear();
}

// A static build can outlive its copyright year, as can an open tab.
function subscribeToYear(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
  };
}

export function SiteFooter({ home, buildYear }: { home: boolean; buildYear: number }) {
  const year = useSyncExternalStore(subscribeToYear, currentYear, () => buildYear);
  const credits = (
    <div className={styles.credits}>
      <span>© {year} {profile.name}</span>
      <a href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
    </div>
  );

  return (
    <footer id="footer" className={`${styles.footer} ${home ? styles.lakeside : styles.compact}`}>
      {home ? <LakesideFooter>{credits}</LakesideFooter> : credits}
    </footer>
  );
}
