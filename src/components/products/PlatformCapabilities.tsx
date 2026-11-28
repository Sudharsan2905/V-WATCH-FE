const ASSETS_MAINTENANCE_ITEMS = [
  {
    title: "Asset Management",
    desc: "Maintain visibility of asset information and equipment across operational locations. Connect asset records with the maintenance activities and teams responsible for keeping facilities running.",
  },
  {
    title: "Maintenance and Service Management",
    desc: "Coordinate support and maintenance activities, service requests and operational tasks through structured workflows. V-Watch AI's facility offering also describes maintenance requests and service orders.",
  },
  {
    title: "Work Orders and Preventive Maintenance",
    desc: "Support work order and preventive maintenance activities based on the selected Aegis package and project configuration.",
  },
  {
    title: "Maintenance Reporting and Insights",
    desc: "Use reporting capabilities, including Power BI reporting where included in the agreed configuration, to review operational information and support maintenance oversight.",
  },
] as const;

const CONNECTED_CAPABILITIES_ITEMS = [
  {
    title: "Workforce Management",
    desc: "Centralise workforce profiles and support real-time identification, tracking and activity visibility. Available capabilities shown on the Products page include person management, access management, profile and pass management, and fatigue or vital monitoring.",
  },
  {
    title: "Operations and Workflows",
    desc: "Connect task management, service orders, maintenance workflows, scheduling and execution tracking to support structured day-to-day operations.",
  },
  {
    title: "Movement and Logistics",
    desc: "Support visibility across vehicle tracking, fleet activity, deliveries, logistics and inventory movement as part of the wider V-Watch AI platform.",
  },
  {
    title: "Safety, Compliance and Operational Intelligence",
    desc: "Connect safety and compliance activities with real-time operational data, alerts, reporting and analytics to support oversight across complex environments.",
  },
] as const;

export default function PlatformCapabilities() {
  return (
    <div className="bg-white">
      {/* Assets & Maintenance Management Section */}
      <section
        aria-labelledby="assets-maintenance-title"
        className="border-t border-[#E7EEF3] px-6 py-16 lg:px-[60px] lg:py-20"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10">
          <div className="flex max-w-[820px] flex-col gap-3">
            <h2
              id="assets-maintenance-title"
              className="text-[28px] font-black leading-[1.2] text-[#030515] sm:text-[36px] lg:text-[42px]"
            >
              CMMS Software for Asset and Maintenance Management
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4E6174] sm:text-[17px]">
              Connect asset records, maintenance activities and operational
              workflows in one platform. V-Watch AI supports teams in
              maintaining asset information, coordinating service activities and
              improving visibility across facility operations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ASSETS_MAINTENANCE_ITEMS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col gap-2.5 rounded-[16px] border border-[#DCEAF1] bg-[#F7FBFD] p-6"
              >
                <h3 className="text-[20px] font-bold leading-[1.3] text-[#0A4B6E]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#4E6174]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Operational Capabilities Section */}
      <section
        aria-labelledby="connected-capabilities-title"
        className="border-t border-[#E7EEF3] bg-[#F5F9FC] px-6 py-16 lg:px-[60px] lg:py-20"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10">
          <div className="flex max-w-[820px] flex-col gap-3">
            <h2
              id="connected-capabilities-title"
              className="text-[28px] font-black leading-[1.2] text-[#030515] sm:text-[36px] lg:text-[42px]"
            >
              Connect Workforce, Operations and Site Activity
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4E6174] sm:text-[17px]">
              Alongside asset and maintenance management, V-Watch AI connects
              workforce information, access, operational workflows, movement and
              logistics, safety and compliance, and operational intelligence.
              This wider context can help teams coordinate work across connected
              environments.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CONNECTED_CAPABILITIES_ITEMS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col gap-2.5 rounded-[16px] border border-[#DCEAF1] bg-white p-6"
              >
                <h3 className="text-[20px] font-bold leading-[1.3] text-[#0A4B6E]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#4E6174]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
