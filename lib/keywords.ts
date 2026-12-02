/**
 * Search wording for each service: the title and description shown in Google
 * results, and the other names people search the same service by.
 *
 * Nothing here appears on a page. It feeds the <title>, the meta description
 * and the structured data only. Every claim restates copy already published
 * on the matching page, so search results never promise more than the page.
 *
 * Titles get " | AOCA" appended, so keep them to 58 characters or fewer.
 * Descriptions: 160 characters or fewer.
 */
export type ServiceSeo = {
  /** <title>, before " | AOCA" */
  title: string;
  /** meta description */
  description: string;
  /** other names for the same service, as people type them into a search */
  terms: string[];
};

/** the nine core expertise pages */
export const serviceSeo: Record<string, ServiceSeo> = {
  "insurance-forensic-engineering": {
    title: "Forensic & Insurance Engineers, Ireland & UK",
    description:
      "Forensic and insurance engineers carrying out several hundred inspections a year: subsidence, structural, fire, flood and storm damage. Ireland, UK and Europe.",
    terms: [
      "forensic engineers",
      "forensic engineering",
      "insurance engineers",
      "insurance claims engineer",
      "insurance engineering inspections",
      "subsidence investigation",
      "structural damage investigation",
      "fire, flood and storm damage assessment",
    ],
  },
  "civil-engineering": {
    title: "Civil Engineering Consultants, Ireland & UK",
    description:
      "Civil engineering consultants: road and active travel design to DMURS and TII standards, SuDS and drainage, flood risk assessment, water supply and geotechnics.",
    terms: [
      "civil engineering consultants",
      "civil engineering services",
      "civil engineers",
      "road design engineers",
      "drainage and SuDS design",
      "flood risk assessment",
      "road safety audits",
      "geotechnical investigation",
    ],
  },
  "structural-engineering": {
    title: "Structural Engineering Consultants, Ireland & UK",
    description:
      "Structural engineering for commercial, industrial, residential and community projects: Eurocode design in steel and concrete, BIM, condition assessments.",
    terms: [
      "structural engineering",
      "structural engineering consultants",
      "structural engineers",
      "structural design",
      "structural condition assessment",
      "steel and reinforced concrete design",
      "Eurocode structural design",
      "BIM structural engineering",
    ],
  },
  "fire-safety-disability-access": {
    title: "Fire Safety & Disability Access Consultants, Ireland",
    description:
      "Fire safety and accessibility consultancy through Fire Safety Consultants, our joint venture with OCF: fire engineering, risk assessments, inclusive design.",
    terms: [
      "fire safety consultants",
      "fire safety consultancy",
      "fire engineering",
      "fire risk assessment",
      "disability access consultants",
      "accessibility consultancy",
      "structural fire engineering",
      "passive fire protection",
    ],
  },
  "project-construction-management": {
    title: "Construction Project Management Consultants, Ireland",
    description:
      "Engineering-led project and construction management: client representative and employer's agent, procurement, programme, cost and risk, site monitoring.",
    terms: [
      "construction project management",
      "project management consultants",
      "construction management services",
      "employer's agent",
      "client representative",
      "procurement and tender management",
      "residential remediation programme management",
    ],
  },
  "consulting-engineering": {
    title: "Consulting Engineers Ireland: Remediation & Expert Witness",
    description:
      "Consulting engineers with over 30 years of practice: pyrite, fire, flood and subsidence remediation, latent defect investigation, expert witness, PSDP.",
    terms: [
      "consulting engineers",
      "engineering consultants",
      "consulting engineering",
      "expert witness engineer",
      "latent defect investigation",
      "pyrite remediation",
      "PSDP services",
      "planning applications",
    ],
  },
  "building-envelope-engineering": {
    title: "Building Envelope Engineers & Consultants, Ireland & UK",
    description:
      "Building envelope engineers for data centre, pharmaceutical and mission-critical buildings: roof and façade wind loads, hygrothermal modelling, envelope audits.",
    terms: [
      "envelope engineer",
      "building envelope engineer",
      "building envelope engineering",
      "building envelope consultants",
      "building envelope specialist",
      "roof and facade engineering",
      "wind load design",
      "hygrothermal modelling",
      "third-party envelope inspection",
    ],
  },
  "building-surveying": {
    title: "Building Surveyors Ireland: Drone, Digital & Thermal",
    description:
      "Building surveying: fitout and refurbishment, digital and drone surveys, legal mapping, building thermal imaging and damp and moisture investigation.",
    terms: [
      "building surveyors",
      "building surveying",
      "drone surveys",
      "digital surveying",
      "thermal imaging survey",
      "damp and moisture survey",
      "legal mapping",
      "fitout and refurbishment surveying",
    ],
  },
  "assigned-certifier": {
    title: "Assigned Certifier & Building Regulation Compliance",
    description:
      "Assigned Certifier under BCAR (S.I. 9 of 2014), BCMS expertise, independent third-party and LDI inspections, technical due diligence and design review.",
    terms: [
      "assigned certifier",
      "BCAR assigned certifier",
      "building control compliance",
      "independent third-party inspections",
      "LDI inspections",
      "technical due diligence",
      "design review",
    ],
  },
};

/** other search names for the specialist pages in lib/landing.ts */
export const landingTerms: Record<string, string[]> = {
  "facade-engineering": [
    "façade engineer",
    "facade engineer",
    "façade engineering",
    "facade engineering",
    "facade consultants",
    "facade engineering consultants",
    "cladding and facade inspection",
  ],
  "data-centre-engineering": [
    "data centre engineering",
    "data center engineering",
    "data centre engineers",
    "data centre structural engineering",
    "data centre envelope engineering",
    "data centre design consultancy",
    "data centre design consultants",
    "data centre consultants",
    "mission-critical building engineering",
  ],
  "building-defect-remediation": [
    "building defect remediation engineer",
    "building defect remediation",
    "defect remediation",
    "building defects engineer",
    "latent defect remediation",
    "apartment defect remediation",
    "cladding remediation",
  ],
  "latent-defects": ["latent defects engineer", "latent defect investigation", "latent defects insurance inspections", "technical audits"],
  "apartment-defects-remediation": ["apartment defects remediation", "apartment defects engineer", "fire safety defects in apartments", "Interim Remediation Scheme"],
  "pyrite-defective-blocks": ["pyrite testing", "pyrite remediation", "defective concrete blocks", "I.S. 465 assessment", "mica and pyrite engineer"],
  "subsidence-engineering": ["subsidence engineer", "subsidence engineers", "subsidence survey", "subsidence surveyor", "subsidence investigation", "subsidence specialists", "subsidence repair", "subsidence repair design", "subsidence report", "commercial subsidence", "subsidence monitoring"],
  "structural-reports-insurance-claims": ["insurance claims engineer", "engineer's report for insurance claim", "causation report", "structural report for insurers"],
  "assigned-certifier-bcar": ["assigned certifier", "BCAR", "BCMS lodgement", "certificate of compliance on completion"],
  "fire-safety-certificates": ["fire safety certificate", "disability access certificate", "DAC application", "fire risk assessment"],
  "structural-engineers-dublin": ["structural engineers Dublin", "structural engineering Dublin", "civil engineers Dublin", "consulting engineers Dublin"],
  "fire-safety-consultants-dublin": ["fire safety consultants Dublin", "fire consultants Dublin", "fire engineer Dublin"],
  "pre-purchase-structural-survey": ["structural survey", "pre-purchase structural survey", "engineer's report before buying"],
  "structural-condition-surveys": ["structural condition survey", "building condition survey", "condition survey", "structural condition assessment", "structural assessment", "property condition survey", "commercial building survey"],
  "expert-witness-engineers": ["expert witness engineer", "engineering expert witness", "structural engineer expert witness", "construction expert witness", "forensic engineer expert witness", "expert witness report"],
};

/** what the firm is known for, in search wording, for the organisation record */
export const firmKeywords = [
  "consulting engineers",
  "engineering consultants",
  "structural engineering",
  "civil engineering",
  "building envelope engineering",
  "envelope engineer",
  "façade engineering",
  "facade engineer",
  "data centre engineering",
  "building defect remediation",
  "latent defects",
  "forensic engineering",
  "insurance engineering",
  "fire safety consultancy",
  "project and construction management",
  "building surveying",
  "assigned certifier",
  "pyrite remediation",
  "subsidence engineering",
  "expert witness",
  "structural condition surveys",
];
