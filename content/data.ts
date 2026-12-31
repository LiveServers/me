export const settings = {
  name: "Brian Kyole",
  location: "Nairobi, Kenya",
  job: "Senior Software Engineer",
  tagline: "I build technology.",
  second: "I make it make sense.",
  contentTagline: "Making technology practical, understandable and valuable.",
  contentFocus:
    "Exploring AI, software, business and the future of technology.",
  bio: "I'm a Senior Software Engineer and Tech Content Creator based in Nairobi, Kenya. With over 6 years of experience building software, I share what I learn about AI, gadgets, software engineering and the technology shaping our everyday lives.",
  years: "6+",
  credential: "AWS Certified",
  workIntro:
    "Over six years of building software across telecommunications, healthcare, digital identity and supply chain technology.",
  topics: ["Software Engineering", "Content Creation"],
  github: "tribeless",
  exclude: [] as string[],
  rss: "https://medium.com/feed/@briankyole10",
};
export const contact = {
  email: "briankyole10@gmail.com",
  message:
    "Whether it's a software project, a gadget you'd like me to review, a brand collaboration or simply a conversation about technology, I'd love to hear from you.",
};
export const seo = {
  title: "Brian Kyole | Senior Software Engineer & Tech Creator",
  description:
    "Brian Kyole is a Nairobi-based Senior Software Engineer and tech content creator exploring AI, gadgets, cloud computing and practical software engineering.",
};
export const social = [
  ["GitHub", "github.com/tribeless"],
  ["LinkedIn", "www.linkedin.com/in/mwau-kyole-292898195"],
  ["TikTok", "tiktok.com/@brian_kyole"],
  ["Instagram", "instagram.com/brian_kyole"],
  ["Facebook", "facebook.com/kyolebrian"],
  ["Medium", "medium.com/@briankyole10"],
  ["Linktree", "linktr.ee/kyole001"],
].map(([name, path]) => ({ name, url: "https://" + path }));
export const employment = [
  [
    "SupplyChainWise",
    "Senior Back End Developer",
    "Oct 2026 – Present",
    "Backend engineering, supply chain technology, AWS infrastructure, PostgreSQL and cloud architecture.",
  ],
  [
    "Smile ID",
    "Solutions Architect",
    "Apr 2026 – Aug 2026",
    "Digital identity verification, enterprise integrations, API architecture and technical solutions consulting.",
  ],
  [
    "Cigna Healthcare",
    "Senior Software Engineer",
    "Aug 2024 – Mar 2026",
    "Healthcare technology and enterprise software engineering.",
  ],
  [
    "Safaricom PLC",
    "Frontend Chapter Lead",
    "May 2023 – Jul 2024",
    "Engineering leadership, frontend engineering, mobile applications, customer onboarding and digital transformation.",
    "Software Engineer 1",
    "Jun 2021 – Apr 2023",
    "Jun 2021 – Jul 2024 · 3 years 2 months",
  ],
  ["Pulsar Limited", "Software Engineer", "Sep 2020 – May 2021", ""],
  ["Mobilit Africa", "Software Engineering Intern", "Aug 2020 – Dec 2020", ""],
].map(
  ([name, role, period, details, previousRole, previousPeriod, tenure]) => ({
    name,
    role,
    period,
    details,
    previousRole,
    previousPeriod,
    tenure,
  }),
);
export const education = [
  {
    name: "Gretsa University",
    degree: "Bachelor of Science in Computer Science",
  },
];
export const certification = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "2025-01",
    expires: "2028-01",
    url: "https://www.credly.com/badges/b946c72e-6391-414a-b83f-5c6a03cf26ba",
  },
];
export const course = [
  ["DevOps Foundations", "2023-01"],
  ["Learning Spring with Spring Boot 2", "2022-12"],
  ["Learning Jenkins", "2022-09"],
  ["Amazon EC2 Fundamentals (2018)", "2022-08"],
].map(([name, issued]) => ({ name, issued, issuer: "LinkedIn Learning" }));
export const technology = [
  ["Languages", "TypeScript", "JavaScript", "Python", "SQL"],
  ["Frontend", "React", "Next.js", "Tailwind CSS"],
  ["Mobile", "React Native"],
  ["Backend", "Node.js", "Fastify", "Express", "FastAPI", "GraphQL"],
  ["Databases", "PostgreSQL", "MongoDB", "MySQL", "Redis"],
  [
    "Cloud and infrastructure",
    "AWS",
    "Docker",
    "AWS CDK",
    "GitHub Actions",
    "Nginx",
  ],
  ["AI and development tools", "Claude", "Cursor", "Codex", "Kiro"],
].map(([name, ...items]) => ({ name, items }));
export const project = [
  [
    "Luku Safi Laundromat Management System",
    "A management platform built to handle the daily operations of my own laundromat business.",
    "Managing day-to-day laundromat operations.",
    "Luku-Safi-Laundromat-Management-System",
    "Next.js",
    "Express",
    "PostgreSQL",
    "TypeScript",
    "Docker",
  ],
  [
    "DBBackup",
    "A Python command-line utility for automating database backups across multiple database management systems.",
    "Repetitive manual backups across databases.",
    "dbbackup",
    "Python",
  ],
  [
    "URL Shortener",
    "A Python-based URL shortening service exploring system design, API authentication, rate limiting and backend architecture.",
    "Shortening long URLs while controlling API access.",
    "url-shortener-python",
    "Python",
  ],
  [
    "Masqany",
    "A rental management software platform.",
    "Managing rentals.",
    "Masqany",
  ],
].map(([name, description, problem, repo, ...items], i) => ({
  name,
  description,
  problem,
  items,
  featured: i === 0,
  url: "https://github.com/LiveServers/" + repo,
}));
export const article = [
  [
    "2026-10-30",
    "Building a Telegram expense bot: the decisions behind a simple command",
    "building-telegram-expense-bot-decisions-behind-simple-mwau-kyole-22jgf",
    "Software Engineering",
  ],
  [
    "2026-01-20",
    "CAP Theorem, Why You Should Understand It",
    "cap-theorem-why-you-should-understand-mwau-kyole-cdvlf",
    "System Design",
  ],
  [
    "2025-12-10",
    "Setting up your domain with Nginx, Certbot, LetsEncrypt and DuckDNS",
    "setting-up-your-domain-nginx-certbot-letsencrypt-duckdns-mwau-kyole-gfvpf",
    "Infrastructure",
  ],
  [
    "2025-12-03",
    "Simple Event Driven Architecture Using S3, SQS, Lambda and Python",
    "simple-event-driven-architecture-using-s3-sqs-lambda-python-kyole-v0zof",
    "Cloud",
  ],
  [
    "2025-11-19",
    "Scaling From Zero to Millions of Users: What I Learned",
    "scaling-from-zero-millions-users-what-i-learned-mwau-kyole-nddqf",
    "System Design",
  ],
  [
    "2020-08-03",
    "Building your weather application with node js",
    "building-your-weather-application-with-node-js-2fb58730464e",
    "Software Engineering",
  ],
  [
    "2020-07-12",
    "How and why to live in the moment",
    "how-and-why-to-live-in-the-moment-97accf47738",
    "Life",
  ],
  [
    "2020-07-10",
    "How to learn a new skill",
    "how-to-learn-a-new-skill-d55c824318f0",
    "Learning",
  ],
].map(([date, title, slug, category], i) => ({
  date,
  title,
  category,
  platform: i < 5 ? "LinkedIn" : "Medium",
  url:
    i < 5
      ? "https://www.linkedin.com/pulse/" + slug + "/"
      : "https://medium.com/@briankyole10/" + slug,
}));
export const video = [];
