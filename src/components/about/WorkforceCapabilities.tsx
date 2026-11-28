const WORKFORCE_ITEMS = [
  {
    title: "HRMS and Workforce Information",
    desc: "Present the HRMS capabilities supported by the current V-Watch AI configuration, explaining how workforce information is managed and connected to site operations.",
  },
  {
    title: "Task Management and Execution",
    desc: "Explain how task management supports the coordination of operational work and workforce responsibilities. Confirm the exact task assignment, scheduling and tracking functions before publishing.",
  },
  {
    title: "Workforce and Performance Visibility",
    desc: "Show how workforce information and operational data contribute to performance visibility. Avoid promising productivity scoring or automated performance evaluation unless these are confirmed product features.",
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
            wider platform. Use this section to explain the workforce functions
            available in the live product.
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
