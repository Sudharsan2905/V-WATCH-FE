import BookADemo from "@/components/common/BookADemo";
import type {
  OnPageSection,
  WalkthroughContent,
} from "@/data/onpage-optimization";

// Plain, server-rendered content sections for the Atlas / Aegis landing pages
// (H2 + text, then H3 + text blocks). Kept static on purpose: the copy is
// SEO-critical, so it is in the HTML on first paint with no animation gating.
// Look follows the neighbouring sections (Lato, #0A4B6E headings, light panels).

const BG = ["bg-[#f5fbff]", "bg-white"] as const;

export default function OnPageSections({
  sections,
}: Readonly<{ sections: OnPageSection[] }>) {
  return (
    <>
      {sections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-title`}
          className={`font-lato relative z-10 px-6 py-12 lg:px-15 lg:py-[72px] ${BG[i % 2]}`}
        >
          <div className="mx-auto w-full max-w-[1290px]">
            <h2
              id={`${section.id}-title`}
              className="max-w-[889px] text-[26px] font-extrabold leading-[34px] text-[#0A4B6E] sm:text-[30px] sm:leading-[38px] lg:text-[36px] lg:leading-[46px]"
            >
              {section.heading}
            </h2>
            <p className="mt-4 max-w-[878px] text-[16px] leading-[26px] text-[#0A4B6E] lg:text-[18px] lg:leading-[28px]">
              {section.text}
            </p>

            <div
              className={`mt-8 grid gap-5 lg:mt-10 lg:gap-6 ${
                section.items.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {section.items.map((item) => (
                <article
                  key={item.heading}
                  className="rounded-[20px] border border-[#D6E6F2] bg-white p-6 shadow-[0_6px_24px_rgba(10,75,110,0.06)] lg:p-7"
                >
                  <h3 className="text-[18px] font-bold leading-[26px] text-[#0A4B6E] lg:text-[20px]">
                    {item.heading}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-[#3F5F73] lg:text-[16px]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

// "Request a Walkthrough" — heading + text, with a button to the lead form on
// the homepage (same destination as the page's bottom "Book a Demo").
export function WalkthroughSection({
  content,
  id = "request-a-walkthrough",
}: Readonly<{ content: WalkthroughContent; id?: string }>) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="font-lato relative z-10 bg-[#f5fbff] px-6 py-14 lg:px-15 lg:py-[88px]"
    >
      <div className="mx-auto flex w-full max-w-[889px] flex-col items-center text-center">
        <h2
          id={`${id}-title`}
          className="text-[26px] font-extrabold leading-[34px] text-[#0A4B6E] sm:text-[30px] sm:leading-[38px] lg:text-[36px] lg:leading-[46px]"
        >
          {content.heading}
        </h2>
        <p className="mt-4 text-[16px] leading-[26px] text-[#0A4B6E] lg:text-[18px] lg:leading-[28px]">
          {content.text}
        </p>
        <div className="mt-8">
          <BookADemo href="/#book-demo" label="Request a Walkthrough" />
        </div>
      </div>
    </section>
  );
}
