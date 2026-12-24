/*
  All portfolio copy lives here. House rule carried over from the project repos:
  every number is MEASURED (with what it was measured on) or labelled as a sample
  or a target. No client or maker names on the page.
  Sources: Robotics/docs (OVERVIEW-ONE-PAGE, PROJECT_MEMORY, ADDING-ARMS-AND-GRIPPERS),
  Event Sim/docs, machine viewer/docs, anomaly detection/docs in D:\playground.
*/

export interface Stop {
  id: "plan" | "simulate" | "pick" | "inspect";
  name: string;
  sub: string;
  title: string;
  body: string;
  proof: string;
}

export const STOPS: Stop[] = [
  {
    id: "plan",
    name: "Plan",
    sub: "the line",
    title: "Plan the line. Prove it fits.",
    body: "A desktop app that builds an electronics line machine by machine, checks it against the real floor and prints a dimensioned drawing. It works with no internet.",
    proof: "The line you see is a sample: 11 machines, 15 m.",
  },
  {
    id: "simulate",
    name: "Simulate",
    sub: "the cell",
    title: "Test the cell before you buy it.",
    body: "A browser simulator that times every axis, then runs whole shifts with random stoppages to compare conveyors with a robot.",
    proof: "Sample machines and sample times, with stoppages. Your cell will give its own answer.",
  },
  {
    id: "pick",
    name: "Pick",
    sub: "the parts",
    title: "Pick from a messy bin.",
    body: "The camera rides on the arm. It finds the tub, photographs the pile and sends the robot to a part it can lift cleanly. This job uses geometry only, with no AI and no graphics card.",
    proof: "Real arm, real parts, December 2026. Shown at double speed.",
  },
  {
    id: "inspect",
    name: "Inspect",
    sub: "the result",
    title: "Measure it. Check the surface.",
    body: "One station gauges the dimensions, then looks for surface defects after learning from good parts only. If anything goes wrong, the part is rejected, never passed.",
    proof: "The app running on synthetic rivets. Accuracy on real parts is still to be measured.",
  },
];

export const SIM_BARS = [
  { name: "Robot with two grippers", value: 540 },
  { name: "Conveyors with queueing", value: 365 },
];

export interface Example {
  id: string;
  ai: boolean;
  /** What the job is, on its button. */
  job: string;
  title: string;
  why: string;
  result: string;
  /** Where the picture comes from, said plainly. */
  source: string;
  before: string;
  after: string;
  alt: string;
}

export const EXAMPLES: Example[] = [
  {
    id: "one-part",
    ai: false,
    job: "Pick one known part",
    title: "One part, a full tub",
    why: "Every part is the same, so the shape is known. The software looks for the hole and the flat face in the depth picture. That needs geometry, not a trained model.",
    result: "11 of the 15 shapes it checked can be lifted now. Green goes first, blue can follow, and grey is left alone.",
    source: "Real photo from the camera on the robot arm, December 2026",
    before: "/line/ex-one-part-a.webp",
    after: "/line/ex-one-part-b.webp",
    alt: "A blue factory tub full of rusty star-shaped steel parts",
  },
  {
    id: "measure",
    ai: false,
    job: "Measure a part",
    title: "Sizes from a shadow",
    why: "A lit background turns the part into a sharp outline. Measuring that outline is arithmetic you can check and calibrate. An AI guess would not be a ruler.",
    result: "The length and the shank are inside tolerance. The head should be 6.000 mm and is not, so the part is rejected.",
    source: "Rendered test part. Accuracy on real parts is still to be measured",
    before: "/line/ex-measure-a.webp",
    after: "/line/ex-measure-b.webp",
    alt: "The black outline of a rivet on a white background",
  },
  {
    id: "many-parts",
    ai: true,
    job: "Pick parts lying any way",
    title: "Shiny parts, every direction",
    why: "Each fitting looks different from every side, and shiny metal confuses the camera. A network trained on the CAD model works out how each one lies in 3D.",
    result: "The coloured parts are the CAD model, drawn where the software says each one is. It was sure of 20 of the 37, and left the rest for the next look.",
    source: "Real photo of 37 hydraulic fittings, with the software's own answer",
    before: "/line/ex-many-parts-a.webp",
    after: "/line/ex-many-parts-b.webp",
    alt: "A brown tub with thirty-seven steel hydraulic fittings scattered in it",
  },
  {
    id: "defect",
    ai: true,
    job: "Find a defect",
    title: "Flaws nobody described",
    why: "You can't write a rule for every crack and dent. The network studies good parts only, then points at whatever looks wrong.",
    result: "Two cracks and a dent are found and marked. The three good washers pass.",
    source: "Rendered test washers, judged by the trained network",
    before: "/line/ex-defect-a.webp",
    after: "/line/ex-defect-b.webp",
    alt: "Six grey washers, three of them with small flaws",
  },
];

export type ArmStatus = "integrated" | "ready" | "client";
export type ArmKind = "industrial" | "cobot" | "plc";

export interface Arm {
  brand: string;
  detail: string;
  status: ArmStatus;
  kind: ArmKind;
}

export const ARMS: Arm[] = [
  { brand: "Epson", detail: "C8 and C12", status: "integrated", kind: "industrial" },
  { brand: "Universal Robots", detail: "e-Series", status: "ready", kind: "cobot" },
  { brand: "ABB", detail: "IRC5, OmniCore", status: "client", kind: "industrial" },
  { brand: "FANUC", detail: "R-30iB", status: "client", kind: "industrial" },
  { brand: "KUKA", detail: "KRC4, KRC5", status: "client", kind: "industrial" },
  { brand: "Yaskawa", detail: "YRC1000", status: "client", kind: "industrial" },
  { brand: "Dobot, Doosan", detail: "Cobots", status: "client", kind: "cobot" },
  { brand: "Any PLC", detail: "Over Modbus TCP", status: "ready", kind: "plc" },
];

/** Shown only for what is past the "small client per brand" stage. */
export const ARM_STATUS_LABEL: Partial<Record<ArmStatus, string>> = {
  integrated: "Proven on a real arm",
  ready: "Protocol ready",
};

export const HARDWARE = [
  { title: "A normal PC", body: "The geometry engine needs no graphics card. The AI engine was built on a GTX 1660, a card from 2019." },
  { title: "A low-cost depth camera", body: "An off-the-shelf Intel RealSense, with software making up the difference to a costly 3D scanner." },
  { title: "No paid robot options", body: "The software sends one line of text per pick. The robot's own controller plans the move." },
];

export const INDUSTRIES = [
  { name: "Auto components", need: "Loading machines from bins, for suppliers in Chennai, Pune and Gurugram." },
  { name: "Electronics lines", need: "Planning SMT lines and finding the bottleneck before buying a machine." },
  { name: "Fasteners and turned parts", need: "Sorting mixed parts, gauging sizes and catching bad surfaces." },
  { name: "Castings and forgings", need: "Finding defects at the end of a long shift, when eyes are tired." },
  { name: "Packaging and FMCG", need: "One OK or reject per item, handed to the PLC that owns the ejector." },
  { name: "MSME job shops", need: "Adding eyes to the arm already on the floor, not buying a new cell." },
];

export const SHOP_FLOOR_DEFAULTS = [
  "Works offline, with no cloud",
  "Operator screens in English and தமிழ்",
  "Unsure parts are left, never guessed",
  "Every pick and reject is logged",
];

export interface Build {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  stack: string[];
  cta: string;
  link: string;
  image?: string;
  live?: boolean;
}

export const SOFTWARE_BUILDS: Build[] = [
  {
    id: "nammaooru",
    name: "NammaOoru",
    kicker: "Civic tech",
    summary: "Anonymous civic-issue reporting for Chennai. Each report is matched to its ward and constituency, so the corporator and the MLA share one public scoreboard.",
    stack: ["React", "Leaflet", "Neon Postgres", "Vercel"],
    cta: "Visit nammaooru.site",
    link: "https://nammaooru.site",
    image: "/projects/nammaooru-feed.jpg",
    live: true,
  },
  {
    id: "clawguard",
    name: "ClawGuard",
    kicker: "Open source, AI-agent security",
    summary: "A firewall for AI agents that blocks by default. Unusual actions ping your phone for approval, and every decision goes into a tamper-evident log.",
    stack: ["TypeScript", "Node", "Telegram", "WhatsApp"],
    cta: "View on GitHub",
    link: "https://github.com/VickyTarun89/clawguard",
    image: "/projects/clawguard-mascot.png",
  },
  {
    id: "crm",
    name: "Construction CRM",
    kicker: "Business software",
    summary: "Projects, budgets, schedules and site logistics in one place, with plain-language questions over the project data.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    cta: "Open the live demo",
    link: "https://brix-pro-agentrive.vercel.app/",
  },
];

export const JOURNEY = [
  { when: "Aerospace", what: "Aeronautical engineering, on systems for the Jaguar fighter aircraft." },
  { when: "United States", what: "Master's study, setbacks, and the resilience built working through them." },
  { when: "Manufacturing", what: "Manufacturing supervisor at BMU, scaling operations and leading teams on the floor." },
  { when: "Many industries", what: "Support, HR, real estate and e-commerce: learning how businesses actually run." },
  { when: "Now", what: "Software that lets machines see, decide and act on Indian shop floors." },
];

/** Opens a WhatsApp chat with the first line already written. The same number is in index.html's search data. */
export const WHATSAPP = `https://wa.me/919500660248?text=${encodeURIComponent("Hi Vignesh, I saw your website and would like to discuss our line.")}`;
