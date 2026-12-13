/*
 * Canonical profile facts. Titles, dates and employer names here must match
 * the resume and LinkedIn exactly. Change them in one place.
 */

export const site = {
  name: "Anthony Atta-Konadu",
  fullName: "Anthony Nana Yaw Atta-Konadu",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anthony-portfolio-nu.vercel.app",
  title: "Anthony Atta-Konadu | Software Engineer, AI Engineer, Project Manager",
  description:
    "Software engineer, AI engineer and PMP-certified project manager in Ghana. Full-stack web applications since 2018, and training data, evaluations and RL environments used by frontier AI labs to improve their models.",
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
