/* ==========================================================================
   DESIGN PROCESS DATA (7 Stages)
   Discover -> Define -> Ideate -> Design -> Prototype -> Validate -> Deliver
   ========================================================================== */

export const PROCESS_STAGES = [
  {
    id: "discover",
    step: "01",
    name: "Discover",
    summary: "Empathy, Research & Problem Space Exploration",
    purpose: "Uncover real user behaviors, business constraints, and market opportunities before drawing pixels.",
    activities: [
      "Qualitative user interviews & field observation",
      "Quantitative analytics & behavioral funnels audit",
      "Competitive ecosystem benchmarking",
      "Stakeholder alignment workshops"
    ],
    artifacts: ["User Interview Syntheses", "Competitive Benchmarking", "Customer Journey Maps", "Heuristic Audits"],
    outcome: "Validated understanding of core user pain points and business success metrics."
  },
  {
    id: "define",
    step: "02",
    name: "Define",
    summary: "Problem Framing & Information Architecture",
    purpose: "Transform raw research observations into crisp problem statements and structural UX foundations.",
    activities: [
      "Synthesizing affinity diagrams into core themes",
      "Creating targeted user personas & Jobs-To-Be-Done",
      "Mapping site maps & hierarchical information architecture",
      "Defining core MVP requirements & scoping"
    ],
    artifacts: ["Problem Statements", "User Personas", "Information Architecture", "Core UX Requirements"],
    outcome: "Clear design briefs and foundational structural site maps."
  },
  {
    id: "ideate",
    step: "03",
    name: "Ideate",
    summary: "Rapid Exploration & Concept Generation",
    purpose: "Explore diverse interaction models and user flows rapidly to identify optimal solutions.",
    activities: [
      "Crazy Eights sketching & concept paper prototyping",
      "Mapping end-to-end user task flows",
      "Low-fidelity wireframing of key screen states",
      "Design critique & cross-functional reviews"
    ],
    artifacts: ["User Flow Diagrams", "Low-Fi Wireframes", "Layout Explorations", "Prioritization Matrix"],
    outcome: "Selected low-fidelity concepts ready for structural wireframe validation."
  },
  {
    id: "design",
    step: "04",
    name: "Design",
    summary: "Spatial Systems & High-Fidelity UI",
    purpose: "Craft accessible visual hierarchies, responsive grid architecture, and scalable design systems.",
    activities: [
      "Establishing 8pt spatial layout grids & fluid typography",
      "Tokenizing light theme color palettes & natural shadow tokens",
      "Building reusable UI component libraries & variants",
      "Designing responsive layouts across 320px - 2560px"
    ],
    artifacts: ["Design System Tokens", "High-Fidelity Screens", "Responsive Grid Breakpoints", "Micro-interaction Specs"],
    outcome: "Production-grade UI design system and high-fidelity screen layouts."
  },
  {
    id: "prototype",
    step: "05",
    name: "Prototype",
    summary: "Interactive Experience & Motion Logic",
    purpose: "Build realistic interactive prototypes to evaluate motion feel and complex state transitions.",
    activities: [
      "Connecting component state variants in Figma",
      "Defining Apple-inspired spring easing curves (cubic-bezier)",
      "Simulating micro-interactions and touch feedback",
      "Testing navigation drawer and modal drawer mechanics"
    ],
    artifacts: ["Interactive Figma Prototypes", "Motion & Transition Specs", "State Transition Charts"],
    outcome: "High-fidelity clickable prototype simulating production software behavior."
  },
  {
    id: "validate",
    step: "06",
    name: "Validate",
    summary: "Usability Testing & Accessibility Audits",
    purpose: "Test interactive prototypes with real users and verify WCAG AA accessibility compliance.",
    activities: [
      "Moderated task-based usability testing sessions",
      "Measuring task completion speed & error rates",
      "Automated & manual WCAG AA contrast/focus audits",
      "Synthesizing feedback into iterative design backlog"
    ],
    artifacts: ["Usability Audit Reports", "WCAG AA Test Logs", "A/B Testing Insights", "Iteration Backlog"],
    outcome: "Empirical validation of usability metrics and accessibility compliance."
  },
  {
    id: "deliver",
    step: "07",
    name: "Deliver",
    summary: "Engineering Handoff & Quality Assurance",
    purpose: "Ensure 100% fidelity translation from design system specs into production frontend code.",
    activities: [
      "Documenting CSS token maps & component props",
      "Exporting optimized SVG vectors & raster assets",
      "Conducting pixel-perfect design QA pairing with developers",
      "Creating release documentation & version changelogs"
    ],
    artifacts: ["Token Handoff Specs", "Component Documentation", "SVG Asset Package", "QA Handoff Checklist"],
    outcome: "Seamless engineering handoff and pixel-perfect production deployment."
  }
];
