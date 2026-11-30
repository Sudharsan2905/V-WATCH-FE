"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  useInView,
} from "motion/react";
import {
  tabBarVariant,
  tabItemVariant,
  panelImageReveal,
  panelHeadingReveal,
  panelItemsReveal,
  panelItemReveal,
  contentSwap,
  imageSwap,
  hoverSpring,
} from "../motionPresets";

const ITEM_DURATION = 5000;

type Item = { title: string; desc?: string };
type Tab = { key: string; tab: string; num: string; subtitle: string; img: string; items: Item[] };
type Selection = { tab: number; item: number; cycle: number };

const TABS: Tab[] = [
  {
    key: "Workforce",
    tab: "Workforce",
    num: "01",
    subtitle: "Managing people, identity, access, and activity",
    img: "/products/workforce.webp",
    items: [
      {
        title: "Person Management",
        desc: "Centralise and manage all workforce profiles with real-time identification, tracking, and activity visibility across your operations.",
      },
      {
        title: "Access Management",
        desc: "Control and monitor who enters your sites and facilities, ensuring only authorised personnel have access at all times.",
      },
      {
        title: "Profile & Pass Management",
        desc: "Maintain accurate worker records, certifications, and digital passes to ensure compliance and smooth site access.",
      },
      {
        title: "Fatigue / Vital Monitoring",
        desc: "Monitor working hours and physical conditions to detect fatigue risks early and improve workforce safety.",
      },
    ],
  },
  {
    key: "Operations",
    tab: "Operations",
    num: "02",
    subtitle: "Managing work, workflows, and execution",
    img: "/products/operations.png",
    items: [
      {
        title: "Task & Project Management",
        desc: "Assign, track, and manage tasks and projects with full visibility from planning through to completion.",
      },
      {
        title: "Work Program Management",
        desc: "Structure and coordinate site activities to ensure work progresses according to schedule and plan.",
      },
      {
        title: "Container & Site Logistics",
        desc: "Track and manage on-site materials, containers, and equipment movement to ensure efficient coordination and minimise delays.",
      },
    ],
  },
  {
    key: "Movement & Logistics",
    tab: "Movement & Logistics",
    num: "03",
    subtitle: "Tracking movement of people, vehicles, and goods across operations",
    img: "/products/logistics.png",
    items: [
      {
        title: "Vehicle Management",
        desc: "Monitor vehicle movement in real time, manage site entry/exit, and detect overstay or unauthorised usage.",
      },
      {
        title: "Logistics Management",
        desc: "Plan and manage deliveries, routes, and dispatch operations to improve efficiency and reduce downtime.",
      },
      {
        title: "Fleet Management",
        desc: "Maintain full visibility over fleet operations, including driver activity, fuel usage, and maintenance schedules.",
      },
    ],
  },
  {
    key: "Assets & Quality",
    tab: "Assets & Quality",
    num: "04",
    subtitle: "Managing physical resources and ensuring operational standards",
    img: "/products/assets.png",
    items: [
      {
        title: "Asset Management",
        desc: "Track asset location, usage, and lifecycle while maintaining accurate records for audits and accountability.",
      },
      {
        title: "Quality Assurance",
        desc: "Ensure operational standards are met through structured audits, training records, and service management workflows.",
      },
    ],
  },
  {
    key: "Safety & Compliance",
    tab: "Safety & Compliance",
    num: "05",
    subtitle: "Ensuring safe operations and regulatory compliance",
    img: "/products/safety.png",
    items: [
      {
        title: "PTW (Permit-to-Work)",
        desc: "Digitise permit workflows to ensure all high-risk work is properly authorised, tracked, and compliant.",
      },
      {
        title: "LOTO (Lockout Tagout)",
        desc: "Control hazardous energy sources and enforce safety procedures during maintenance and operations.",
      },
      {
        title: "EMS (Environmental Monitoring)",
        desc: "Monitor environmental conditions such as air quality, emissions, and site impact to ensure compliance with environmental standards.",
      },
      {
        title: "AI Safety Monitoring",
        desc: "Use intelligent video analytics to detect unsafe behaviour, monitor traffic flow, and identify potential hazards in real time.",
      },
    ],
  },
  {
    key: "Intelligence & Productivity",
    tab: "Intelligence & AI",
    num: "06",
    subtitle: "Turning operational data into measurable performance",
    img: "/products/ai.png",
    items: [
      {
        title: "Productivity Management",
        desc: "Track manhours, monitor progress, and analyse productivity using real-time data and Power BI dashboards.",
      },
      {
        title: "IIMP AI Assistance",
        desc: "Leverage AI-driven assistance to support decision-making, automate insights, and improve operational efficiency.",
      },
      {
        title: "HRMS",
        desc: "Simplify HR operations with integrated attendance, payroll, claims, and employee management.",
      },
    ],
  },
  {
    key: "Advanced & Emerging",
    tab: "Integrations",
    num: "07",
    subtitle: "Expanding capabilities through advanced technologies",
    img: "/products/integrations.png",
    items: [
      {
        title: "Drone Integration",
        desc: "Capture aerial data and monitor site progress through drone integration for enhanced visibility and analysis.",
      },
      {
        title: "AI Robotics",
        desc: "Introduce automation into construction and operational workflows to improve efficiency and reduce manual dependency.",
      },
    ],
  },
];

export default function CapabilityTabs() {
  const [{ tab, item, cycle }, setSelection] = useState<Selection>({
    tab: 0,
    item: 0,
    cycle: 0,
  });
  const active = TABS[tab];
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -20% 0px" });

  // Horizontally-scrollable tab bar (mobile): keep the active tab centred so the
  // selection is always fully visible — including the last tab, which otherwise
  // sits cut off at the right edge. No-op on desktop where the bar doesn't scroll.
  const tabScrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const container = tabScrollerRef.current;
    const el = tabRefs.current[tab];
    if (!container || !el) return;
    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const delta = elRect.left - containerRect.left - (containerRect.width - elRect.width) / 2;
    container.scrollTo({ left: container.scrollLeft + delta, behavior: "smooth" });
  }, [tab]);

  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    if (!inView || hasEntered) return;
    const id = setTimeout(() => setHasEntered(true), 2300);
    return () => clearTimeout(id);
  }, [inView, hasEntered]);

  const itemsAnimate = inView ? "show" : "hidden";

  function selectTab(i: number) {
    setSelection((current) => ({
      tab: i,
      item: 0,
      cycle: current.cycle + 1,
    }));
  }

  function selectItem(i: number) {
    setSelection((current) => ({
      ...current,
      item: i,
      cycle: current.cycle + 1,
    }));
  }

  function advance() {
    setSelection((current) => {
      const nextItem = current.item + 1;

      if (nextItem < TABS[current.tab].items.length) {
        return { ...current, item: nextItem, cycle: current.cycle + 1 };
      }

      return { ...current, item: 0, cycle: current.cycle + 1 };
    });
  }

  return (
    <MotionConfig reducedMotion="user">
    <section className="relative overflow-hidden bg-white px-6 py-6 lg:py-20 lg:px-[60px] -mt-px">
      <div
        ref={sectionRef}
        className="relative z-10 mx-auto flex items-center w-full max-w-[1410px] flex-col gap-10"
      >
        <div className="flex max-w-[820px] flex-col items-center gap-3 text-center">
          <h2 className="text-[28px] font-black leading-[1.2] text-[#030515] sm:text-[36px] lg:text-[42px]">
            One Connected Platform for Your Operational Capabilities
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#4E6174] sm:text-[17px]">
            V-Watch AI brings together integrated capabilities for workforce
            management, operations, movement and logistics, assets and quality,
            safety and compliance, intelligence and AI, and system integrations.
            Explore the capabilities relevant to your operational requirements.
          </p>
        </div>

        <LayoutGroup>
          <motion.div
            ref={tabScrollerRef}
            className="flex w-full flex-wrap items-center justify-center gap-2.5 rounded-[26px] border-[1.25px] border-white/80 bg-[linear-gradient(180deg,rgba(233,238,255,0.6),rgba(193,236,255,0.6))] p-1.5 shadow-[6px_10px_23px_rgba(217,226,255,0.85),0_13px_100px_rgba(199,199,199,0.25)] lg:h-14 lg:flex-nowrap lg:justify-start lg:overflow-x-auto lg:overflow-y-hidden lg:rounded-full [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            variants={tabBarVariant}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            {TABS.map((t, i) => (
              <motion.button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                onClick={() => selectTab(i)}
                variants={tabItemVariant}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={hoverSpring}
                className={`relative flex h-9 flex-none items-center justify-center whitespace-nowrap rounded-full px-4 text-[15px] font-medium transition-colors duration-300 sm:text-[17px] lg:h-full lg:flex-1 lg:px-4 lg:text-[20px] ${
                  i === tab ? "text-white" : "text-[#202020] hover:text-[#0A4B6E]"
                }`}
              >
                {i === tab && (
                  <motion.span
                    layoutId="active-tab"
                    aria-hidden
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-transparent [background:linear-gradient(180deg,#21B1F1,#9CDCFF)_padding-box,linear-gradient(180deg,rgba(255,255,255,0.83),rgba(255,255,255,0.2))_border-box] shadow-[0_6px_42px_0_rgba(212,240,255,0.4),2px_5px_14px_0_rgba(255,255,255,0.6),inset_0_-2px_27px_rgba(126,207,250,0.6)]"
                  />
                )}
                <span className="relative z-10">{t.tab}</span>
              </motion.button>
            ))}
          </motion.div>
        </LayoutGroup>

        <div className="flex w-full max-w-[1160px] flex-col items-stretch gap-[30px] lg:flex-row lg:items-stretch">
          <motion.div
            className="relative h-[300px] overflow-hidden rounded-[32px] border border-white p-[14px] [background:linear-gradient(180deg,rgba(43,127,255,0.05),rgba(97,95,255,0.05))] shadow-[0_0_14px_0_rgba(79,194,255,0.1),0_0_26px_2px_rgba(92,183,232,0.16),inset_0_0_18px_6px_rgba(255,255,255,0.9)] sm:h-[380px] lg:h-[444px] lg:w-[614px] lg:shrink-0"
            variants={panelImageReveal}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            <div
              className="relative h-full w-full overflow-hidden rounded-[24px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, #000 15%, #000 85%, transparent), linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, transparent, #000 15%, #000 85%, transparent), linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)",
                maskComposite: "intersect",
              }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={tab}
                  className="absolute inset-0"
                  variants={imageSwap}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <Image
                    src={active.img}
                    alt={`${active.key} illustration`}
                    fill
                    className="object-cover"
                    sizes="585px"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="flex flex-1 flex-col gap-5 w-full lg:max-w-[508px]">
            <motion.div
              variants={panelHeadingReveal}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  className="flex items-start gap-4"
                  variants={contentSwap}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                <div className="flex flex-1 flex-col gap-1.5 text-[#0A4B6E]">
                  <p className="text-[26px] font-bold">{active.key}</p>
                  <p className="text-[20px] font-normal">{active.subtitle}</p>
                </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <motion.div
              className="flex flex-1 flex-col justify-start gap-7 pt-2.5"
              variants={hasEntered ? undefined : panelItemsReveal}
              initial={hasEntered ? false : "hidden"}
              animate={hasEntered ? false : itemsAnimate}
            >
              {active.items.map((it, i) => {
                const isOpen = i === item;
                return (
                  <motion.button
                    key={it.title}
                    type="button"
                    onClick={() => selectItem(i)}
                    variants={hasEntered ? undefined : panelItemReveal}
                    className="flex w-full flex-col gap-2.5 text-left"
                  >
                    <motion.p
                      animate={{ color: isOpen ? "#5CB7E8" : "#0A4B6E"}}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="text-[20px] font-bold"
                    >
                      {it.title}
                    </motion.p>
                    <AnimatePresence initial={false}>
                      {it.desc && isOpen && (
                        <motion.span
                          key="desc"
                          aria-hidden={!isOpen}
                          initial={{ opacity: 0, height: 0, y: 10 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0, y: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="block overflow-hidden"
                        >
                          <span className="block text-[18px] font-normal leading-[26px] text-[#5CB7E8]">
                            {it.desc}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#EAF3FB] shadow-[0_-2px_4px_rgba(156,220,255,0.10)]">
                      {isOpen && inView && (
                        <span
                          key={`${tab}-${item}-${cycle}`}
                          onAnimationEnd={advance}
                          className="absolute inset-0 w-full rounded-full bg-[linear-gradient(90deg,#4AC8FF,#7ECFFA)] shadow-[0_0_10px_1px_rgba(122,223,255,0.85)] [will-change:transform]"
                          style={{ animation: `progressGrow ${ITEM_DURATION}ms linear forwards` }}
                        />
                      )}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Every tab's full content, in the page HTML but not displayed
            (`hidden`): the panel above shows one tab at a time, and only after
            a click, so without this a crawler (or any visitor without
            JavaScript) would only ever see the first tab. Plain text, no
            headings: the tab labels are controls, not headings. */}
        <div hidden data-crawlable-tabs>
          {TABS.map((t) => (
            <div key={t.key}>
              <p>{t.key}</p>
              <p>{t.subtitle}</p>
              <ul>
                {t.items.map((it) => (
                  <li key={it.title}>
                    <p>{it.title}</p>
                    {it.desc && <p>{it.desc}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
