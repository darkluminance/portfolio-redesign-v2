"use client";

import { useEffect, useRef } from "react";
import styles from "./pour-over.module.css";

function animate(svg: SVGSVGElement) {
  const main = svg.closest("main")!;
  const footerLinks = document.getElementById("footer-links")!;
  const parts: Record<string, SVGElement> = {};
  svg.querySelectorAll<SVGElement>("[id]").forEach(el => { parts[el.id] = el; });
  const set = (id: string, name: string, value: number | string) =>
    parts[id].setAttribute(name, String(value));
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const phase = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
  const ease = (t: number) => t * t * (3 - 2 * t);
  const fade = (id: string, value: number) => set(id, "opacity", value);
  const contact = .415;
  const release = .775;

  // The 300-unit canvas keeps its proportions. Extra height increases only
  // the two falls, never the size of the equipment or its scroll position.
  let gap = 0;
  function layout() {
    const { width, height, right } = svg.getBoundingClientRect();
    // Keep the links clear while the cup stays fixed beside them.
    const inset = footerLinks.getBoundingClientRect().left;
    footerLinks.style.paddingInlineStart = width ? `${Math.max(0, right + 12 - inset)}px` : "";
    if (!width) return;
    gap = Math.max(0, 150 * height / width - 300);
    svg.setAttribute("viewBox", "0 " + -gap + " 300 " + (600 + 2 * gap));
    set("kettleMount", "transform", "translate(0 " + -gap + ")");
    set("cup", "transform", "translate(0 " + gap + ")");
    schedule();
  }

  function pour(p: number) {
    // At 32 degrees the spout mouth (204, 64) lands at (205, 129).
    const tilt = ease(phase(p, .035, .115));
    set("kettle", "transform", "rotate(" + 32 * tilt + " 91 98)");
    fade("kettle", 1 - ease(phase(p, .205, .28)));

    const head = phase(p, .115, contact);
    const tail = phase(p, .22, .535);
    const start = 129 - gap;
    const distance = 259 - start;
    const top = start + tail * distance;
    const bottom = start + head * distance;
    const length = bottom - top;
    set("stream", "d", `M205 ${top} V${bottom}`);
    fade("water", clamp(length / 8));
    set("tip", "transform", "translate(205 " + bottom + ")");
    fade("tip", ease(phase(head, .03, .1)) * (1 - phase(head, .96, 1)));
    set("glint", "d", "M211 " + (top + length * .45) + " v" + Math.min(16, length / 4));
    fade("glint", .85 * ease(phase(length, 18, 36)));
  }

  function extract(p: number, after: number) {
    const reveal = phase(p, contact, .51);
    set("filterFront", "r", 105 * (1 - (1-reveal) ** 2));
    fade("filter", ease(phase(reveal,0,.35)) * (1 - ease(phase(p, release, .836))));
    const brew = ease(phase(p, .485, .658));
    const wet = ease(phase(p, contact, .56));
    fade("bloom", phase(p, contact, .445));
    fade("spray", (1-phase(p, .525, .55)) * (.73+.27*Math.sin(97*p)));
    set("spray", "transform", `translate(0 ${1.5 * Math.cos(97*p)})`);
    set("pool", "rx", 4 + 40 * wet);
    set("pool", "ry", 1 + 5 * wet);
    const y = 271 + 72 * brew;
    set("wash", "d", `M140 260 H270 V${y-13} C227 ${y-16} 227 ${y} 205 ${y}
      S170 ${y-15} 140 ${y-12}Z`);
    fade("wash", wet * (1 - .68 * ease(phase(p, .67, release))));

    // Surface tension holds one bead until its neck pinches off.
    const growth = ease(phase(p, .626, release));
    const stretch = ease(phase(p, .72, release));
    const width = 7 * growth;
    const neck = width * (.86 - .8 * stretch);
    const length = 9 * growth + 6 * stretch;
    const at = 347 + length;
    set("bead", "d", `M${205-neck} 347 C${205-neck} 353 ${205-width} ${at-5} ${205-width} ${at}
      a${width} ${width} 0 0 0 ${width*2} 0 C${205+width} ${at-5} ${205+neck} 353 ${205+neck} 347Z`);
    fade("bead", p < release ? Math.min(1,growth * 5) : 0);
    const fall = phase(p, release, 1);
    const flatten = phase(after, 0, .065);
    fade("drop", p >= release ? 1 - flatten : 0);
    set("drop", "transform", `translate(205 ${362 + (117 + gap) * fall + 8 * flatten}) scale(1 ${1-flatten})`);
  }

  function impact(t: number) {
    // Reveal the rim from the point of impact, then the body and handle.
    const reveal = phase(t, 0, .235);
    fade("cup", Math.min(1, t * 30));
    set("cupFront", "r", 112 * (1 - (1-reveal) ** 2));
    fade("finish", Math.min(1, t * 18));
    const ripple = 1 - (1 - phase(t,0,.58)) ** 2;
    set("ripple","rx", 2 + 34 * ripple);
    set("ripple","ry", .5 + 4 * ripple);
    fade("ripple", 1 - ripple ** 3);
    const splash = Math.sin(Math.PI * phase(t,0,.38));
    fade("splash", splash);
    set("splash","transform", `translate(205 487) scale(${splash}) translate(-205 -487)`);
    fade("steam", ease(phase(t, .18, .34)));
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  // Only the steam keeps moving when scrolling stops.
  function update() {
    frame = 0;
    if (reduced.matches) return;
    const footerTop = main.getBoundingClientRect().bottom;
    const remaining = footerTop - window.innerHeight;
    const range = window.scrollY + remaining;
    const scroll = range > 0 ? clamp(window.scrollY / range) : 0;
    const appear = ease(phase(scroll, 0, .035));
    // Fade over the last stretch of clear space above the landscape.
    const imageTop = footerLinks.getBoundingClientRect().bottom;
    const clearance = imageTop - parts.cup.getBoundingClientRect().bottom - 6;
    const toBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const fadeDistance = window.innerHeight * .12;
    const disappear = ease(phase(Math.min(clearance, toBottom), fadeDistance, 0));
    const after = phase(scroll, .86, .97);
    svg.setAttribute("opacity", String(appear * (1 - disappear)));
    parts.steam.classList.toggle(styles.steaming, after > .18 && disappear < 1);
    if (disappear === 1) return;

    const progress = phase(scroll, 0, .86);
    pour(progress);
    extract(progress, after);
    impact(after);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  const observer = new ResizeObserver(layout);
  observer.observe(svg);
  observer.observe(main);
  observer.observe(footerLinks);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  reduced.addEventListener("change", schedule);
  layout();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    footerLinks.style.removeProperty("padding-inline-start");
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    reduced.removeEventListener("change", schedule);
  };
}

export function PourOver() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (ref.current) return animate(ref.current);
  }, []);

  return (
    <svg
      ref={ref}
      opacity="0"
      aria-hidden="true"
      className={styles.drawing}
      viewBox="0 0 300 600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <clipPath id="filterReveal"><circle id="filterFront" cx="205" cy="259" r="0"/></clipPath>
        <clipPath id="cupReveal"><circle id="cupFront" cx="205" cy="487" r="0"/></clipPath>
        <clipPath id="cone">
          <path d="M148 266 Q205 284 262 266 L219 333 H191Z"/>
        </clipPath>
      </defs>

      {/* One loop handle and a long, tapering neck. */}
      <g id="kettleMount">
        <g id="kettle">
          <path d="M49 75 H36 C1 75 9 119 37 124"/>
          <path d="M142 114 C169 113 154 54 202 59 L204 64 C168 62 189 133 146 133"/>
          <path d="M63 61 Q53 61 50 72 L36 128 Q32 145 50 145 H132 Q150 145 146 128
                   L132 72 Q129 61 119 61Z" fill="var(--paper)"/>
          <path d="M64 61 Q91 40 118 61 M91 50 V42 M84 42 H98"/>
        </g>
      </g>

      {/* Dripper. The coffee wash advances down the inside of the cone. */}
      <g id="filter" clipPath="url(#filterReveal)" opacity="0">
        <path d="M259 274 C291 262 294 305 239 307 M255 282 C279 273 277 297 244 299"/>
        <path d="M148 266 L191 333 H219 L262 266"/>
        <g clipPath="url(#cone)" className={styles.liquid}>
          <path id="wash" fill="currentColor" fillOpacity=".19" strokeWidth="1.7"/>
        </g>
        <path className={styles.fine} d="M166 278 Q180 293 193 324 M186 281 Q196 302 201 325
                              M208 282 Q211 301 208 325 M230 281 Q227 302 215 324
                              M251 277 Q242 299 222 317"/>
        <path d="M145 261 C146 244 265 244 265 261 V266 C264 282 146 282 145 266Z" fill="var(--paper)"/>
        <path d="M146 261 C151 278 259 278 264 261"/>
        <path d="M153 261 L149 246 Q150 242 154 243 Q205 230 256 243 Q260 244 260 247 L257 261
                 Q208 275 153 261Z" fill="var(--paper)"/>
        <ellipse cx="205" cy="259" rx="49" ry="7.5" stroke="none" fill="var(--brew)" opacity=".12"/>
        <path className={`${styles.liquid} ${styles.fine}`} d="M154 259 Q166 252 187 253 Q198 250 209 252 Q239 252 256 259"/>
        <path className={`${styles.liquid} ${styles.fine}`} d="M171 259 l2 -1 M184 261 h2 M224 257 h2 M236 260 h1"/>
        <g id="bloom" className={styles.liquid} opacity="0">
          <ellipse id="pool" cx="205" cy="259" rx="1" ry="1" fill="currentColor" fillOpacity=".23" strokeWidth="1.4"/>
          <path id="spray" d="M197 253 l-4 -4 M213 253 l5 -5 M198 259 q7 4 14 0"/>
        </g>
        <rect x="162" y="333" width="86" height="7" rx="3.5" fill="var(--paper)"/>
        <path d="M196 340 V344 Q196 347 199 347 H211 Q214 347 214 344 V340"/>
      </g>

      <g id="water" opacity="0">
        <path id="stream" strokeWidth="2.8"/>
        <path id="tip" d="M0 -8 C0 -4 -3 -2 -3 0 A3 3 0 0 0 3 0 C3 -2 0 -4 0 -8Z" stroke="none" fill="currentColor"/>
        <path id="glint" className={styles.fine}/>
      </g>

      <g className={styles.liquid}>
        <path id="bead" fill="currentColor"/>
        <g id="drop" opacity="0">
          <path d="M0 -13 C-1 -9 -7 -3 -7 1 A7 7 0 1 0 7 1 C7 -3 1 -9 0 -13Z" fill="currentColor"/>
          <path d="M-3.6 1 q0 2 2 3" stroke="var(--paper)" strokeWidth="1.4"/>
        </g>
      </g>

      {/* The round-bottomed mug echoes the coffee glyph in the intro. */}
      <g id="cup" clipPath="url(#cupReveal)" opacity="0">
        <path d="M251 498 H263 C295 498 292 545 248 542 M251 506 H263 C283 506 278 535 250 534"/>
        <path fill="var(--paper)" d="M159 487 V524 Q159 562 196 562 H214 Q251 562 251 524 V487"/>
        <ellipse fill="var(--paper)" cx="205" cy="487" rx="46" ry="7.5"/>
        <g className={styles.fine}>
          <path d="M170 507 V522 Q170 531 173 536"/>
          <path d="M190 534 l10 -17 q1 -2 2 0 l10 17z M207 525 l4 -6 q1 -2 2 0 l9 15 H212"/>
        </g>
        <path d="M145 563 H264 M134 563 H138 M271 563 H276" className={styles.fine} opacity=".5"/>
        <g className={styles.liquid} id="finish" opacity="0">
          <ellipse cx="205" cy="488" rx="39" ry="5.5" fill="currentColor" stroke="none" opacity=".22"/>
          <ellipse id="ripple" cx="205" cy="487" rx="1" ry="1" strokeWidth="1.6"/>
          <path id="splash" d="M199 486 Q195 475 188 473 M211 486 Q217 474 223 476 M179 467 l-2 -3 M228 467 l2 -2"/>
        </g>
        <g id="steam" opacity="0">
          <path pathLength="100" d="M196 475 C207 458 184 452 195 433 Q199 426 196 420"/>
          <path pathLength="100" d="M213 475 C223 460 204 455 213 441 Q218 433 214 428"/>
        </g>
      </g>
    </svg>
  );
}
