/**
 * On-page optimisation copy for the Atlas (/pre-construction) and Aegis
 * (/live-operations) landing pages — from the client's "ONPAGE OPTIMIZATION"
 * workbook (ATLAS / AEGIS sheets). Text is used exactly as supplied.
 *
 * Meta title / description and the hero H1 + text live with each page (see the
 * page files and src/data/post-construction.ts).
 */

export type OnPageSection = {
  id: string;
  /** H2 */
  heading: string;
  /** Text under the H2 */
  text: string;
  /** H3 + text blocks */
  items: { heading: string; text: string }[];
};

export type WalkthroughContent = {
  /** H2 */
  heading: string;
  text: string;
};

// ─── Atlas — /pre-construction ───────────────────────────────────────────────

export const ATLAS_HERO = {
  heading: "Construction Operations Management Software for Construction Delivery",
  subtitle:
    "Atlas supports construction delivery and workforce management. Depending on project configuration, teams can use it for worker enrolment, site access and screening, vendor management, and training or compliance records.",
};

export const ATLAS_SECTIONS: OnPageSection[] = [
  {
    id: "construction-operations",
    heading: "Manage Construction Delivery and Site Operations",
    text: "Atlas supports construction delivery and workforce management. Depending on project configuration, teams can use it for worker enrolment, site access and screening, vendor management, and training or compliance records.",
    items: [
      {
        heading: "Worker Enrolment and Workforce Records",
        text: "Support worker enrolment and maintain workforce-related records as part of construction delivery, based on the project configuration.",
      },
      {
        heading: "Site Access and Screening",
        text: "Support site access and screening workflows to help teams manage who is entering the construction environment.",
      },
      {
        heading: "Vendor Management",
        text: "Support vendor management and the coordination of relevant vendor information within the construction project.",
      },
    ],
  },
  {
    id: "workforce-and-compliance",
    heading: "Keep Workforce and Compliance Information Connected",
    text: "Atlas can support the capture of training and compliance records as work progresses. Available workflows depend on the agreed project configuration.",
    items: [
      {
        heading: "Training and Compliance Records",
        text: "Capture relevant training or compliance records to support construction site oversight.",
      },
      {
        heading: "Construction Delivery Records",
        text: "Maintain workforce, site access and vendor records during construction delivery to support project coordination.",
      },
    ],
  },
  {
    id: "digital-handover",
    heading: "Prepare Construction Information for the Next Project Stage",
    text: "Atlas forms the construction-stage part of the connected V-Watch AI journey. Relevant construction records and project information can be carried forward into Aegis through the agreed digital handover process.",
    items: [
      {
        heading: "Organise Records for Handover",
        text: "Identify relevant workforce, site access, vendor and project records to be carried forward based on the agreed project setup.",
      },
      {
        heading: "Connect Construction Delivery with Aegis",
        text: "Support a more connected transition by transferring relevant construction information into Aegis based on the agreed project setup.",
      },
    ],
  },
];

export const ATLAS_WALKTHROUGH: WalkthroughContent = {
  heading: "See How Atlas Supports Your Construction Operations",
  text: "Tell us about your construction project and the workforce, site access and vendor workflows you need to manage. The V-Watch AI team can walk you through the relevant Atlas capabilities and confirm the available configuration.",
};

// ─── Aegis — /live-operations ────────────────────────────────────────────────

// (The Aegis hero H1 + text are in src/data/post-construction.ts.)

export const AEGIS_SECTIONS: OnPageSection[] = [
  {
    id: "dlp-and-post-construction",
    heading: "Manage Post-Construction Site Responsibilities",
    text: "After construction handover, facility teams may need to follow up on outstanding defects while taking responsibility for day-to-day operations. Aegis uses relevant construction project information to support this transition and Defects Liability Period (DLP) follow-up.",
    items: [
      {
        heading: "Access Relevant Construction Records",
        text: "Use project information carried forward through the agreed digital handover process to refer to asset details, inspection records, test documentation and contractor information.",
      },
      {
        heading: "Maintain Visibility of Outstanding Defects",
        text: "Support follow-up on unresolved defects and rectification activities during the Defects Liability Period. The specific workflow depends on the project setup.",
      },
      {
        heading: "Refer to Contractor and Project Information",
        text: "Help facility teams identify relevant project records and contractor information when coordinating post-handover follow-up.",
      },
    ],
  },
  {
    id: "facility-operations",
    heading: "Connect Construction Information with Facility Operations",
    text: "Aegis supports ongoing facility operations after construction handover. Available capabilities depend on the selected package and agreed project configuration.",
    items: [
      {
        heading: "Asset Records",
        text: "Maintain access to asset information that facility teams may need when managing the property after construction handover.",
      },
      {
        heading: "Maintenance and Preventive Maintenance",
        text: "Support maintenance and preventive maintenance activities. Work order availability depends on the selected Aegis package.",
      },
      {
        heading: "Maintenance Reporting",
        text: "Use reporting capabilities to support operational oversight. Power BI reporting or other reporting arrangements depend on the agreed configuration.",
      },
    ],
  },
  {
    id: "digital-handover",
    heading: "Carry Relevant Construction Records into Aegis",
    text: "Digital Handover supports the transfer of relevant construction information from Atlas into Aegis. Project teams can identify which records need to carry forward based on the agreed project setup.",
    items: [
      {
        heading: "Prepare Information for the Handover",
        text: "Organise relevant construction records and project information for transfer from Atlas into Aegis.",
      },
      {
        heading: "Support Teams After Handover",
        text: "Help facility and operations teams access relevant information for DLP follow-up, asset management and ongoing maintenance.",
      },
    ],
  },
];

export const AEGIS_WALKTHROUGH: WalkthroughContent = {
  heading: "See How Aegis Supports Your Post-Construction Operations",
  text: "Tell us about your project, handover requirements and facility workflows. The V-Watch AI team can walk you through the relevant Aegis capabilities and confirm which functions are available for your package.",
};
