"use client";

import Connected from "@/components/industries/Connected";

const STEPS = [
  {
    icon: "capture",
    title: "Capture Workforce and Site Data",
    desc: "Collect real-time data across access, movement and operations to build a clearer view of activity across the environment.",
  },
  {
    icon: "control",
    title: "Control Access, Workflows and Compliance",
    desc: "Manage permissions, workflows and compliance from one platform, helping teams coordinate operational requirements.",
  },
  {
    icon: "prove",
    title: "Prove Performance with Operational Insights",
    desc: "Generate insights and reports that provide visibility into operational activity and support decisions based on available data.",
  },
];

export default function OurApproach() {
  return (
    <Connected
      connected={{
        heading: "A Practical Approach to Workforce and Operational Management",
        subtitle:
          "V-Watch AI follows a Capture, Control and Prove approach to help organizations collect operational data, manage permissions and workflows, and generate information that supports operational oversight.",
        steps: STEPS,
        stepsAsHeadings: true,
      }}
    />
  );
}
