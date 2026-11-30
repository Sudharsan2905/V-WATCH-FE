// PLACEHOLDER COPY: the client's sheet gave writer instructions for these three
// cards, not final text. The wording below only restates what the site already
// says (the "HRMS + Task Management" module, workforce and performance, and the
// Products page's person / access / task / work-programme capabilities). It
// deliberately makes no promise about assignment, scheduling, rostering,
// payroll or productivity scoring. Replace with the client's approved copy.
const WORKFORCE_ITEMS = [
  {
    title: "HRMS and Workforce Information",
    desc: "The HRMS module keeps workforce information within the wider V-Watch AI platform, so people, access and site operations are connected rather than managed in separate tools.",
  },
  {
    title: "Task Management and Execution",
    desc: "Task management supports the coordination of operational work and workforce responsibilities.",
  },
  {
    title: "Workforce and Performance Visibility",
    desc: "Workforce information and operational data come together in one platform, contributing to visibility of workforce activity and performance.",
  },
] as const;

export default function WorkforceCapabilities() {
  return (
    <section
      aria-labelledby="workforce-capabilities-title"
      className="bg-[#F5FBFF] px-4 py-[60px] sm:px-6 lg:px-[60px] lg:py-[80px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
        <div className="flex max-w-[820px] flex-col gap-3">
          <h2
            id="workforce-capabilities-title"
            className="text-[22px] font-bold leading-normal text-[#0a4b6e] lg:text-[28px]"
          >
            Workforce Management Connected with HRMS and Task Management
          </h2>
          <p className="font-lato text-[16px] leading-[26px] text-[#314158] lg:text-[18px]">
            V-Watch AI describes its workforce capability through an HRMS + Task
            Management module, connecting workforce and performance with the
            wider platform.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {WORKFORCE_ITEMS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-2.5 rounded-[22px] bg-white p-6 shadow-[0px_4px_24px_rgba(10,75,110,0.07)]"
            >
              <h3 className="font-['Lato'] text-[18px] font-bold leading-[1.3] text-[#0F172A]">
                {item.title}
              </h3>
              <p className="font-['Lato'] text-[15px] leading-[24px] text-[#314158]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
