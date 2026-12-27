import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import day from "./lakeside-day.webp";
import night from "./lakeside-night.webp";
import styles from "./lakeside-footer.module.css";

const sceneAlt =
  "A photographer and a black cat face a mountain lake with a camera and a steaming mug of coffee beside them on the dock.";

const socialLinks = [
  { name: "GitHub", href: profile.githubUrl },
  { name: "LinkedIn", href: profile.linkedinUrl },
  { name: "Instagram", href: profile.instagramUrl },
];

export function LakesideFooter() {
  return (
    <footer id="footer" className={styles.footer}>
      <div id="footer-links" className={styles.inset}>
        <div className={styles.columns}>
          <div>
            <h2>Until Next time.</h2>
            <a href={`mailto:${profile.socialEmail}`} className={styles.address}>
              {profile.socialEmail} <ArrowUpRight aria-hidden />
            </a>
          </div>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            <Link href="/projects">Projects</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/resume">Résumé</Link>
          </nav>
          <nav aria-label="Elsewhere">
            <h3>Elsewhere</h3>
            {socialLinks.map(({ name, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={13} aria-hidden />
              </a>
            ))}
          </nav>
        </div>
      </div>
      <Image src={day} alt={sceneAlt} className={`${styles.scene} dark:hidden`} unoptimized />
      <Image src={night} alt={sceneAlt} className={`${styles.scene} hidden dark:block`} unoptimized />
      <div className={`${styles.inset} ${styles.credits}`}>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
      </div>
    </footer>
  );
}
