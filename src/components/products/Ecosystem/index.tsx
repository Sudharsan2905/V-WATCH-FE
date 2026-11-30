"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";
import TechnologyPartners from "@/components/products/TechnologyPartners";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const cardLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

// Sequence for the top block: header first, cards staggering in on the left,
// the map revealing alongside, then the callout label over it.
const cardsStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const mapReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE, delay: 0.35 },
  },
};

const calloutReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay: 0.8 },
  },
};

// Trigger each column as IT enters the viewport — never on one tall wrapping
// container (which, being taller than the screen on mobile, fires the moment its
// top scrolls in and animates the map while it's still below the fold). The
// negative bottom margin pulls the trigger line up so a group animates just
// after it clears the fold.
const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -120px 0px" } as const;

const COMPANIES: { name: string; country: string; logo: string }[] = [
  {
    name: "SS Surveillance and Communication Sdn Bhd",
    country: "Malaysia",
    logo: "/products/eco/si-1.png",
  },
  {
    name: "SS Tech Pte Ltd",
    country: "Singapore",
    logo: "/products/eco/si-2.png",
  },
  {
    name: "QuSol Innovations India Pvt Ltd",
    country: "India",
    logo: "/products/eco/si-3.png",
  },
];

function IconBox({ src }: Readonly<{ src: string }>) {
  return (
    <span className="flex size-[54px] shrink-0 items-center justify-center rounded-[14px] border-2 border-white bg-[rgba(244,251,255,0.2)] shadow-[9px_7px_60px_rgba(255,255,255,0.4),6px_10px_23px_rgba(217,226,255,0.85),0_13px_100px_rgba(199,199,199,0.25)]">
      <Image src={src} alt="" width={36} height={36} className="size-9" />
    </span>
  );
}

export default function Ecosystem() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-white px-6 pb-20 lg:px-[60px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_35%,rgba(176,226,243,0.5),transparent_60%),linear-gradient(180deg,#f6fcfe_0%,#eaf7fa_45%,#dff2f3_70%)]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, #000 180px, #000 90%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0, #000 180px, #000 80%)",
          }}
        />

        <Image
          src="/products/BackgroundEcoSystem.webp"
          alt=""
          aria-hidden
          width={1728}
          height={1629}
          className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover object-top opacity-20 [filter:invert(1)_hue-rotate(25deg)_saturate(0.4)_brightness(1.2)]"
          sizes="100vw"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, #000 180px, #000 80%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0, #000 180px, #000 80%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col gap-[30px]">
          {/* System integrators + world map */}
          <div className="flex flex-col items-start gap-[30px] lg:flex-row lg:max-h-[389px] lg:h-[389px]">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="flex w-full flex-col gap-[30px] lg:w-[482px] lg:h-[372px]"
            >
              <motion.div
                variants={fadeUp}
                className="flex items-start gap-3.5 mt-6 px-4 lg:mt-0 lg:px-0"
              >
                <IconBox src="/products/eco/icon-integrators.svg" />
                <div className="flex-1">
                  <h3 className="text-[20px] font-bold leading-[26px] text-[#0A4B6E]">
                    System Integrators
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#4E6174]">
                    Work with regional implementation partners that provide
                    on-ground delivery and implementation support. The Products
                    page currently lists partners in Malaysia, Singapore and
                    India.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={cardsStagger}
                className="flex flex-col gap-6"
              >
                {COMPANIES.map((c) => (
                  <motion.div
                    key={c.name}
                    variants={cardLeft}
                    className="relative w-full overflow-hidden rounded-[16px] border-[1.25px] border-white/80 bg-white/[0.32] py-4 pl-[78px] pr-5 shadow-[inset_0_4px_84px_white,inset_20px_0_24px_rgba(126,207,250,0.1),inset_-20px_0_24px_rgba(126,207,250,0.1),0_10px_30px_rgba(126,207,250,0.22)]"
                  >
                    <span className="absolute left-[18px] top-4 flex size-12 items-center justify-center overflow-hidden rounded-full bg-white">
                      <Image
                        src={c.logo}
                        alt={c.name}
                        width={48}
                        height={48}
                        className="size-full object-cover"
                      />
                    </span>
                    <p className="text-[18px] font-medium leading-[1.1] text-[#1d293d]">
                      {c.name}
                    </p>
                    <p className="mt-1.5 text-[16px] font-normal leading-[22px] text-[#314158]">
                      {c.country}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* World map with callout — top-aligned in the upper-right, bleeding
                to the right edge */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="relative flex flex-1 items-start self-stretch"
            >
              <motion.div
                variants={mapReveal}
                className="relative w-full lg:max-h-[389px] lg:h-[389px] lg:-mr-[60px] lg:-mt-2"
              >
                <Image
                  src="/products/World_map.webp"
                  alt="Global delivery map"
                  height={389}
                  width={648}
                  className="object-contain [filter:drop-shadow(0_18px_34px_rgba(79,194,255,0.28))]"
                  sizes="389px"
                />
              </motion.div>
              <motion.div
                variants={calloutReveal}
                className="absolute bottom-2 left-0 flex min-h-[60px] w-full max-w-[633px] items-center gap-3.5 rounded-l-[40px] rounded-r-[16px] border border-white/60 bg-[linear-gradient(180deg,rgba(184,230,255,0.6),rgba(193,236,255,0.6))] py-2 pl-px pr-[14px] shadow-[0_1px_2px_0_rgba(184,230,255,0.5),inset_0_-6px_23px_rgba(212,240,255,0.24)] backdrop-blur-[10px]"
              >
                <span className="flex size-[58px] shrink-0 items-center justify-center rounded-full border-[1.25px] border-white bg-[linear-gradient(180deg,rgba(184,230,255,0.6),rgba(193,236,255,0.6))]">
                  <Image
                    src="/products/Globe.svg"
                    alt="Delivery icon"
                    width={35}
                    height={35}
                    className="size-11"
                  />
                </span>
                <p className="flex-1 text-[18px] font-medium leading-6 text-[#1d293d]">
                  Ensuring reliable implementation across regions and
                  environments.
                </p>
              </motion.div>
            </motion.div>
          </div>

          <TechnologyPartners
            content={{
              title: "Technology Partners",
              titleAsHeading: true,
              subtitle: "Integrated with leading systems",
              description:
                "Connect V-Watch AI with relevant technologies and existing systems to extend functionality and support the agreed technical environment.",
              note: "Designed to integrate not replace your existing systems.",
            }}
          />
        </div>
      </section>
    </MotionConfig>
  );
}
