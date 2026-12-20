import {
  CodeXml,
  Landmark,
  FileSignature,
  Fingerprint,
  FileText,
  Zap,
  Database,
  SquarePen,
} from "lucide-react";
import ambienceImg from "../../public/Ambience.png";

import kansaiImg from "../../public/Kansai.png";
import lucazImg from "../../public/Lucaz.png";
import rakminaImg from "../../public/Rakmina.png";
import samImg from "../../public/Sam.png";
import xoditorImg from "../../public/Xoditor.png";

export const projects = [
  {
    owner: "NIRC Nepal",
    category: "Government services",
    title: "GWP – Government Public Services Portal",
    image: null,
    tags: ["Java", "Grails", "Groovy", "MinIO", "MySQL"],
    role: "Full-Stack Developer",
    problem:
      "Municipal staff need to track citizen requests from registration through approval and dispatch.",
    built:
      "At NIRC Nepal, I helped build and maintain a municipal platform for citizen services, approvals and official documents.",
    result:
      "Staff can track document status, prepare letters from editable templates and sign them within the approval process.",
    notes: [
      [
        "Digital signatures",
        "I integrated digital signing into the administrative workflow for official documents.",
      ],
      [
        "Hardware integration",
        "I connected fingerprint scanners to service forms. Separately, I integrated electronic signature pads to capture handwritten signatures.",
      ],
      [
        "Document tracking",
        "I worked on incoming registration (Darta), outgoing dispatch (Chalani), recommendation letters (Sifarish) and approval notes (Tippani).",
      ],
      [
        "Print layouts",
        "I generated PDFs from HTML with Nepali Unicode fonts, configurable letterheads, dynamic headers and footers, QR codes and pagination. I handled Nepali dates and Nepali and English number formats.",
      ],
      [
        "Storage",
        "I integrated MinIO for document uploads, retrieval and file migration across organization-specific workflows.",
      ],
      [
        "Municipal operations",
        "I contributed to inventory, vehicle and equipment records, monthly fuel allocations and approvals, agricultural records, training registration, citizen assistance, reporting and notifications.",
      ],
      [
        "Backend",
        "I developed REST APIs with Grails controllers and Groovy services, including validation and exception handling. I worked with MariaDB and MySQL for search, filtering and pagination.",
      ],
    ],
    link: null,
  },
  {
    owner: "Personal project",
    category: "Restaurant operations",
    title: "Restaurant Management System",
    image: lucazImg,
    tags: ["Next.js", "MariaDB", "Node.js WebSockets", "Local-First Queue"],
    role: "Full-stack developer",
    problem: "Kitchen staff need to see orders entered at the counter.",
    built:
      "I connected the ordering interface to a Node.js backend over WebSockets so kitchen staff can see new orders in real time.",
    result:
      "Counter staff can keep entering orders during a connection drop. The order screen queues their changes.",
    caseStudy: {
      challenge:
        "A dropped connection can interrupt service. I used a local queue to separate taking an order from sending it to the kitchen. A queued order still needs a connection to reach the display.",
    },
    link: null,
  },
  {
    owner: "Personal project",
    category: "EMBEDDABLE DOCUMENT EDITOR",
    title: "Xoditor",
    image: xoditorImg,
    tags: ["Vanilla JavaScript", "CodeMirror", "HTML Source", "Nepali Fonts"],
    role: "Frontend developer",
    problem: "Authors need rich text and direct access to the underlying HTML.",
    built:
      "I built an embeddable rich text editor in vanilla JavaScript with table editing, Nepali fonts and a CodeMirror view for editing HTML.",
    result:
      "Authors can edit a table visually, then switch to its HTML source in the same document.",
    link: "https://xoditor.rameshmaharjan.info.np/",
  },
  {
    owner: "NIRC Nepal",
    category: "RECRUITMENT SERVICES",
    title: "Rakmina Consultancy",
    image: rakminaImg,
    tags: ["Multilingual routing", "Job listings"],
    role: "Full-stack developer",
    problem: "Job seekers and employers need different ways to get started.",
    built:
      "I built language-specific routes and separate entry points for job seekers and employers.",
    result:
      "Job seekers can browse openings, while employers can register to look for staff.",
    caseStudy: {
      challenge:
        "I organized the recruitment journey around two tasks, browsing job listings and registering to hire.",
    },
    link: "https://rakmina.lt/en",
  },
  {
    owner: "Personal project",
    category: "BUSINESS WEBSITE",
    title: "Ambience Infosys",
    image: ambienceImg,
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    role: "Full-stack developer",
    problem: "Visitors need to understand the company’s services.",
    built:
      "I built React service pages and an inquiry form for prospective customers.",
    result:
      "Visitors can open a service description and send the team an inquiry from the same site.",
    link: "https://ambienceinfosys.com.np/",
  },
  {
    owner: "Personal project",
    category: "EDUCATION & ADMISSIONS PORTAL",
    title: "Kansai Japanese Language School",
    image: kansaiImg,
    tags: ["Next.js", "MariaDB", "Tailwind CSS", "Node.js"],
    role: "Full-stack developer",
    problem: "Applicants need guidance through course enrollment.",
    built:
      "I split enrollment into steps and added field validation to guide applicants through the form.",
    result:
      "Applicants see which field needs attention while completing the enrollment form.",
    link: null,
  },
  {
    owner: "Personal project",
    category: "EXPERIMENTAL 3D & KINETIC WEB",
    title: "Sam Maharjan Creative Folio",
    image: samImg,
    tags: ["Next.js 16", "Three.js", "WebGL Shaders", "Framer Motion"],
    role: "Full-stack developer",
    problem: "The portfolio needed a distinctive way to present creative work.",
    built:
      "I paired animated typography with interactive Three.js scenes and WebGL shaders.",
    result:
      "Visitors can explore the creative work through interactive scenes on the page.",
    link: null,
  },
];

export const capabilities = [
  [
    CodeXml,
    "Full-Stack Development",
    "Java and Grails APIs, relational databases and interfaces in React and Next.js.",
  ],
  [
    Landmark,
    "Government Applications",
    "Citizen requests, municipal records and administrative approvals.",
  ],
  [
    FileSignature,
    "Digital Signatures",
    "Digital signing for official documents within approval workflows.",
  ],
  [
    Fingerprint,
    "Hardware Integration",
    "Fingerprint scanner input and handwritten capture from electronic signature pads.",
  ],
  [
    FileText,
    "Document Engineering",
    "HTML-to-PDF templates with Nepali fonts, QR codes and print pagination.",
  ],
  [
    Zap,
    "Real-Time Applications",
    "WebSocket kitchen displays and local order queues for connection interruptions.",
  ],
  [
    Database,
    "Object Storage",
    "MinIO uploads, retrieval and migration of organization-specific documents.",
  ],
  [
    SquarePen,
    "Developer Tools",
    "Embeddable browser editors with visual and HTML source editing.",
  ],
] as const;
export const stack = [
  [
    "Frontend",
    "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS",
  ],
  ["Backend", "Java, Groovy, Grails, Node.js, Python, PHP, Laravel"],
  ["Database and storage", "MariaDB, MySQL, PostgreSQL, MinIO"],
  ["Tools and infrastructure", "GitHub, CodeMirror, cPanel"],
  [
    "Specialized technologies",
    "REST APIs, WebSockets, PDF generation, QR codes, digital signatures, fingerprint scanners, signature pads, Three.js, WebGL",
  ],
];
