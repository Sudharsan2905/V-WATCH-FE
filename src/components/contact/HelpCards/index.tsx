"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay },
  }),
};

const cardLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE, delay },
  }),
};

const cardRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE, delay },
  }),
};

// The hero above is 754px tall on lg, so this section starts just under the
// fold. A low `amount` would fire the moment its top edge peeked over the
// viewport bottom — with Lenis smoothing the scroll, the reveal would be over
// before the cards were actually on screen. Pull the trigger line up and
// require a real slice of the block to be visible.
const VIEWPORT = {
  once: true,
  amount: 0.3,
  margin: "0px 0px -120px 0px",
} as const;

type CardProps = {
  iconSrc: string;
  title: string;
  desc: string;
  illustration: React.ReactNode;
  bgSrc?: string;
  bgPosition?: string;
  cta?: React.ReactNode;
  className?: string;
  textMaxWidth?: string;
  // Responsive max-width utility classes for the text block (e.g. to constrain
  // text only below lg). Applied in addition to textMaxWidth.
  textClassName?: string;
  variants?: Variants;
  delay?: number;
};

const CARD_SHADOW =
  "shadow-[0px_5.08px_15.23px_rgba(56,144,192,0.16),inset_-4px_-4px_20px_rgba(255,255,255,0.6),inset_4px_4px_24px_rgba(255,255,255,0.6)]";

const ICON_BADGE_SHADOW =
  "shadow-[0px_5px_14px_rgba(92,183,232,0.14),inset_0px_0px_24px_rgba(62,159,254,0.04),inset_0px_0px_1.67px_rgba(184,230,255,0.08)]";

function IconBadge({ src }: Readonly<{ src: string }>) {
  return (
    <div
      className={`absolute left-[17.3px] top-[17.31px] z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white ${ICON_BADGE_SHADOW}`}
    >
      <Image
        src={src}
        alt=""
        width={26}
        height={26}
        unoptimized
        className="h-[26px] w-[26px] object-contain"
      />
    </div>
  );
}

function HelpCard({
  iconSrc,
  title,
  desc,
  illustration,
  bgSrc,
  bgPosition = "center",
  cta,
  className = "",
  textMaxWidth,
  textClassName = "",
  variants = fadeUp,
  delay = 0,
}: Readonly<CardProps>) {
  return (
    <motion.div
      variants={variants}
      custom={delay}
      className={`relative overflow-hidden rounded-[27.08px] border-[0.85px] border-white bg-white ${CARD_SHADOW} ${className}`}
    >
      {/* Pattern background (per-card decorative SVG) */}
      {bgSrc && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `url(${bgSrc})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: bgPosition,
          }}
        />
      )}

      {/* Decorative corner blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-5 h-[96px] w-[96px] rounded-full"
        style={{
          background:
            "linear-gradient(230.92deg, rgba(57,175,253,0.3) -0.23%, rgba(71,127,255,0.3) 100.3%)",
          filter: "blur(69px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-5 -left-6 h-[96px] w-[96px] rounded-full"
        style={{
          background:
            "linear-gradient(230.92deg, rgba(57,175,253,0.3) -0.23%, rgba(71,127,255,0.3) 100.3%)",
          filter: "blur(69px)",
        }}
      />

      {illustration}

      <IconBadge src={iconSrc} />

      <div className="relative z-10 flex h-full flex-col gap-[8.46px] pl-[16.92px] pr-[16.92px] pt-[82.92px] pb-[16.92px]">
        <div
          className={`flex flex-col gap-[8.46px] ${textClassName}`}
          style={textMaxWidth ? { maxWidth: textMaxWidth } : undefined}
        >
          <h3 className="text-[16px] font-bold leading-[20px] text-[#0F172A] sm:text-[18px] sm:leading-[22px]">
            {title}
          </h3>
          <p className="text-[14px] font-normal leading-[20px] text-[#314158] sm:text-[16px] sm:leading-[22px]">
            {desc}
          </p>
        </div>

        {cta && <div className="mt-[20.31px]">{cta}</div>}
      </div>
    </motion.div>
  );
}

export default function HelpCards() {
  return (
    <MotionConfig reducedMotion="user">
    <section className="relative -mt-6 overflow-hidden rounded-t-[40px] bg-[#F2F8FE] px-6 py-8 lg:-mt-16 lg:rounded-t-[60px] lg:px-[60px] lg:py-10">
      <motion.div
        className="relative mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[30px]"
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
      >
        {/* Heading */}
        <motion.header variants={fadeUp} className="flex w-full max-w-[1160px] flex-col gap-2.5">
          <h2 className="text-[19px] font-bold leading-[25px] text-[#0A4B6E] sm:text-[26px] sm:leading-[31px]">
            How Can We Help with Your Infrastructure Site Safety Requirements?
          </h2>
          <p className="max-w-[735px] text-[14px] font-normal leading-[21px] text-[#0A4B6E] sm:text-[20px] sm:leading-[28px]">
            Whether you are exploring site safety solutions, evaluating platform
            capabilities or need assistance with an existing setup, connect with
            the appropriate V-Watch AI team.
          </p>
        </motion.header>

        {/* Card grid with decorative background */}
        <div className="relative w-full max-w-[1160px]">
          {/* Decorative blurred ellipses behind cards */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[-68px] top-[206px] hidden h-[148px] w-[610px] rounded-full lg:block"
            style={{
              background: "rgba(10,142,200,0.3)",
              opacity: 0.5,
              filter: "blur(126px)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-[437px] top-[175px] hidden h-[172px] w-[810px] rounded-full lg:block"
            style={{
              background: "rgba(10,142,200,0.3)",
              opacity: 0.5,
              filter: "blur(126px)",
            }}
          />
          {/* Card layout: 1 col on mobile, 2 cols (left tall, right stack) on lg */}
          <div className="relative grid grid-cols-1 gap-[30px] lg:grid-cols-[406.15px_440px] lg:justify-center lg:gap-10 lg:px-10">
            {/* Left tall card */}
            <HelpCard
              iconSrc="/contact/icons/sales.svg"
              title="Sales and Product Enquiries"
              desc="Discuss how V-Watch AI may support site safety, workforce visibility, site access and operational requirements across your infrastructure project."
              illustration={
                <>
                  {/* Below lg the card is compact, so the phone illustration is
                      shown as a right-side vignette (matching the General/Support
                      cards) instead of the full-width bottom artwork used on the
                      tall lg card. */}
                  <Image
                    src="/contact/cards/Ellipse 3585.svg"
                    alt=""
                    width={275}
                    height={275}
                    unoptimized
                    className="pointer-events-none absolute right-[-56px] top-[6px] h-[210px] w-[210px] md:right-[0px] lg:right-auto lg:left-[80px] lg:top-[145px] lg:h-[300px] lg:w-[300px]"
                  />
                  <Image
                    src="/contact/cards/cardimage.svg"
                    alt=""
                    width={501}
                    height={334}
                    unoptimized
                    className="pointer-events-none absolute right-[-26px] top-[56px] h-[128px] w-[192px] md:right-[14px] lg:right-auto lg:left-[-6px] lg:top-[130px] lg:h-[294px] lg:w-[440px]"
                  />
                </>
              }
              bgSrc="/contact/cards/bgpattern.svg"
              className="min-h-[200px] lg:h-[440px]"
              textClassName="max-w-[190px] lg:max-w-none"
              variants={cardLeft}
              delay={0.1}
            />

            {/* Right stacked cards */}
            <div className="flex flex-col gap-[30px]">
              <HelpCard
                iconSrc="/contact/icons/general.svg"
                title="General Enquiries"
                desc="Ask questions about the V-Watch AI platform, its capabilities or the solutions relevant to your operating environment."
                illustration={
                  <>
                    <Image
                      src="/contact/cards/Ellipse 3585.svg"
                      alt=""
                      width={182}
                      height={182}
                      unoptimized
                      className="pointer-events-none absolute right-[-60px] md:right-[10px] lg:right-auto lg:left-[220px]"
                      style={{
                        width: "220px",
                        height: "220px",
                        top: "0px",
                      }}
                    />
                    <Image
                      src="/contact/cards/general enquire image.svg"
                      alt=""
                      width={195}
                      height={130}
                      unoptimized
                      className="pointer-events-none absolute right-[-20px] md:right-[25px] lg:right-auto lg:left-[245px]"
                      style={{
                        width: "195px",
                        height: "130px",
                        top: "45px",
                      }}
                    />
                  </>
                }
                bgSrc="/contact/cards/bgpattern.svg"
                bgPosition="left center"
                className="min-h-[200px] lg:h-[203.08px]"
                textMaxWidth="235.23px"
                variants={cardRight}
                delay={0.2}
              />
              <HelpCard
                iconSrc="/contact/icons/support.svg"
                title="Support Requests"
                desc="If you are an existing customer, contact the team for assistance with your current setup or technical issues."
                illustration={
                  <>
                    <Image
                      src="/contact/cards/Ellipse 3585.svg"
                      alt=""
                      width={182}
                      height={182}
                      unoptimized
                      className="pointer-events-none absolute right-[-60px] md:right-[10px] lg:right-auto lg:left-[235px]"
                      style={{
                        width: "220px",
                        height: "220px",
                        top: "0px",
                      }}
                    />
                    <Image
                      src="/contact/cards/support request image.svg"
                      alt=""
                      width={245}
                      height={163}
                      unoptimized
                      className="pointer-events-none absolute right-[-60px] md:right-[25px] lg:right-auto lg:left-[205px]"
                      style={{
                        width: "245px",
                        height: "163px",
                        top: "30px",
                      }}
                    />
                  </>
                }
                bgSrc="/contact/cards/bgpattern.svg"
                bgPosition="left center"
                className="min-h-[200px] lg:h-[203.08px]"
                textMaxWidth="235.23px"
                variants={cardRight}
                delay={0.32}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
    </MotionConfig>
  );
}
