/*
 * Canonical profile facts. Titles, dates and employer names here must match
 * the resume and LinkedIn exactly. Change them in one place.
 */

export const site = {
  name: "Anthony Atta-Konadu",
  fullName: "Anthony Nana Yaw Atta-Konadu",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anthony-portfolio-nu.vercel.app",
  title: "Anthony Atta-Konadu | AI engineer: training data, evals, RL environments",
  description:
    "AI engineer in Ghana building fine-tuning datasets, LLM evaluations and RL environments for frontier-lab models and AI agents, backed by six years of full-stack engineering and a PMP.",
  location: "Accra, Ghana",
  email: "95attakayny@gmail.com",
  links: {
    github: "https://github.com/95wordsmith",
    linkedin: "https://www.linkedin.com/in/anthonyattakonadu",
  },
  resumePdf: "/resume/Anthony-Atta-Konadu-Resume.pdf",
};

export type Role = {
  title: string;
  company: string;
  place: string;
  start: string;
  end: string;
  summary: string;
};

export const experience: Role[] = [
  {
    title: "AI Engineer Team Lead",
    company: "Turing",
    place: "Remote",
    start: "Sep 2024",
    end: "Present",
    summary:
      "Training data, evaluations and RL environments for models built by frontier AI labs. I work on the tasks, verifiers, test harnesses and playbooks with the labs’ research teams, mostly in Python and JavaScript/TypeScript, and I lead and calibrate the contributor teams that deliver them: pods of up to 8 at first, later teams of up to 80.",
  },
  {
    title: "Senior Software Engineer",
    company: "Scratchcode Academy",
    place: "Accra, Ghana",
    start: "Mar 2019",
    end: "Sep 2024",
    summary:
      "Led designers, developers and consultants delivering client web applications. React and Next.js on the front, Node.js services over PostgreSQL, MongoDB and Redis behind them, shipped in Docker through CI/CD.",
  },
  {
    title: "Frontend Engineer",
    company: "Decentpak Ventures",
    place: "Accra, Ghana",
    start: "Aug 2018",
    end: "Mar 2019",
    summary:
      "Led front-end development of two e-commerce platforms, including vendor management and Stripe and Mobile Money payments. Cut page load time by 25% with Webpack code-splitting and asset optimization.",
  },
];

export const credentials = [
  {
    label: "2022",
    title: "Project Management Professional (PMP)",
    detail: "Project Management Institute",
  },
  {
    label: "2022",
    title: "MSc Project Management",
    detail: "Kwame Nkrumah University of Science and Technology (KNUST), Kumasi",
  },
];

export const sideBuilds = [
  {
    name: "Local coding agent",
    detail:
      "A Cursor-style coding agent that runs entirely on local models through Ollama. No code leaves the machine.",
  },
  {
    name: "RL environment platform and JSON verifier suite",
    detail:
      "Agent tasks defined against stateful environments, with test harnesses that check the final state against declarative JSON expectations.",
  },
  {
    name: "Google Calendar agent",
    detail: "An AI agent that reads and manages a calendar through tool calls.",
  },
];
