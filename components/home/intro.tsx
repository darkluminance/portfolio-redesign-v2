"use client";

import { useState } from "react";
import { Mrs_Saint_Delafield } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import {
  CoffeeGlyph,
  GitHubIcon,
  hoverIconPaths,
  HoverIconName,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";

const handwriting = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"] });

export function Intro() {
  const [active, setActive] = useState<HoverIconName | null>(null);

  // Shared hover wiring for keyword/link words that reveal a background icon.
  const hover = (icon: HoverIconName) => ({
    onMouseEnter: () => setActive(icon),
    onMouseLeave: () => setActive(null),
  });

  const kw =
    "cursor-default border-b border-dotted border-ink/30 font-semibold text-ink transition-colors hover:border-brand hover:text-brand";
  const ulink =
    "border-b border-line pb-px transition-colors hover:border-brand hover:text-brand";

  return (
    <section className="relative flex min-h-screen flex-col justify-start pb-24 pt-12 md:pb-0 md:pt-[14vh]">
      {/* Hover background icons */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-500",
          active ? "opacity-100" : "opacity-0"
        )}
      >
        {(Object.keys(hoverIconPaths) as HoverIconName[]).map((name) => (
          <span
            key={name}
            className={cn(
              "absolute bottom-[6%] right-[4%] transition-[opacity,scale] duration-500",
              active === name
                ? "scale-100 opacity-100 [animation:floaty_6s_ease-in-out_infinite]"
                : "scale-90 opacity-0"
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-auto w-[200px] fill-none stroke-brand opacity-[0.22] [&_*]:[vector-effect:non-scaling-stroke] md:w-[min(340px,28vw)]"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {hoverIconPaths[name]}
            </svg>
          </span>
        ))}
      </div>

      <div className="relative z-[1] flex flex-col gap-x-[60px] gap-y-10 md:flex-row md:flex-wrap md:items-start md:justify-between">
        <div className="max-w-[600px]">
          <div className="klabel mb-[26px]">
            Software Engineer — Dhaka, Bangladesh
          </div>
          <h1 className="mb-9 font-serif text-[38px] leading-[1.02] md:text-[56px]">
            Hello, I&apos;m Raiyan<span className="text-brand">.</span>
          </h1>
          <p className="mb-[26px] text-[18px] leading-[2]">
            I am an engineer with around 4 years of experience, currently working at{" "}
            <Link
              href="https://www.enosisbd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={ulink}
            >
              Enosis Solutions
            </Link>
            . I have coded{" "}
            <span className="font-semibold">scalable web applications</span>, developed{" "}
            <span className="font-semibold">AI agents</span>,{" "}
            <span className="font-semibold">designed</span> products, built{" "}
            <span className="font-semibold">APIs</span>,{" "}
            <span className="font-semibold">led</span> cross-functional{" "}
            <span className="font-semibold">teams</span> and made various types
            of <span className="font-semibold">games</span> as a hobby.
          </p>
          <p className="text-[18px] leading-[2]">
            I love to{" "}
            <span className={kw} {...hover("plane")}>
              travel
            </span>
            , especially to the{" "}
            <span className={kw} {...hover("mountain")}>
              mountains
            </span>
            . I own a{" "}
            <Link
              href="https://www.sony.com/ng/electronics/interchangeable-lens-cameras/ilce-6400a"
              target="_blank"
              rel="noopener noreferrer"
              className={ulink}
              {...hover("camera")}
            >
              Sony-A6400
            </Link>{" "}
            that frames my passion towards{" "}
            <Link href="/gallery" className={ulink} {...hover("camera")}>
              photography
            </Link>
            . I also occasionally do{" "}
            <Link href="/digital-arts" className={ulink} {...hover("pen")}>
              digital arts
            </Link>
            . I am a fan of{" "}
            <Link href="/games-played" className={ulink} {...hover("game")}>
              video-games
            </Link>{" "}
            and anime. My big dream is to someday own a{" "}
            <span className={kw} {...hover("cat")}>
              cat
            </span>
            .
          </p>
          <span
            className={`${handwriting.className} mt-[30px] inline-flex cursor-default items-center gap-2 text-2xl leading-tight text-brand`}
            {...hover("coffee")}
          >
            <span aria-hidden className="font-sans text-lg">—</span>
            A Coffee Lover
              <CoffeeGlyph className="size-6 -translate-y-[7px]" />
          </span>
        </div>

        <div className="order-first flex-none md:order-none md:text-center">
          <Image
            src="/me.jpg"
            alt="Raiyan Abrar"
            width={160}
            height={160}
            priority
            className="h-28 w-28 rounded-full object-cover grayscale contrast-[1.02] md:h-40 md:w-40"
          />
          <div className="mt-5 flex justify-start md:justify-center">
            <SocialLink href={profile.linkedinUrl} label="LinkedIn">
              <LinkedInIcon />
            </SocialLink>
            <SocialLink href={profile.githubUrl} label="GitHub">
              <GitHubIcon />
            </SocialLink>
            <SocialLink href={`mailto:${profile.socialEmail}`} label="Email">
              <MailIcon />
            </SocialLink>
            <SocialLink href={profile.instagramUrl} label="Instagram">
              <InstagramIcon />
            </SocialLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const isMail = href.startsWith("mailto:");
  return (
    <Link
      href={href}
      aria-label={label}
      {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
      className="grid size-10 place-items-center text-label transition-all hover:-translate-y-0.5 hover:text-ink [&>svg]:size-6"
    >
      {children}
    </Link>
  );
}
