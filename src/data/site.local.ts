/**
 * Site content. Everything personal lives here (profile, about, work, education, publications and talks);
 * blog posts and projects are Markdown files in src/md/. Edit, commit, push: Vercel redeploys.
 * Text that differs by language is written as { en, th }.
 */
import type { Lang } from '../i18n';
import { a } from '../assets';

type T = Record<Lang, string>;
export const t = (v: T | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

export const profile = {
  name: { en: 'Charunthon Limseelo', th: 'ชลันธร ลิ้มสีโล' } as T,
  nickname: { en: 'Boat', th: 'โบ๊ท' } as T,
  handle: 'boatchrnthn',
  role: { en: 'AI researcher & Gold Microsoft Learn Student Ambassador', th: 'นักวิจัย AI และ Gold Microsoft Learn Student Ambassador' } as T,
  intro: {
    en: 'is a Computer Engineering student at KMUTT and a Gold Microsoft Learn Student Ambassador, researching small language models, cloud computing and data engineering.',
    th: 'นักศึกษาวิศวกรรมคอมพิวเตอร์ มจธ. และ Gold Microsoft Learn Student Ambassador ผู้ทำวิจัยด้านโมเดลภาษาขนาดเล็ก คลาวด์คอมพิวติง และวิศวกรรมข้อมูล',
  } as T,
  /** Short description for <meta> and social cards (keep the full "name + blurb" under ~155 characters). */
  blurb: {
    en: 'is a Computer Engineering student at KMUTT researching small language models, cloud computing and data engineering.',
    th: 'นักศึกษาวิศวกรรมคอมพิวเตอร์ มจธ. ผู้ทำวิจัยด้านโมเดลภาษาขนาดเล็ก คลาวด์ และวิศวกรรมข้อมูล',
  } as T,
  /** Homepage headline. Words wrapped in *asterisks* are set in the serif. `|` is a line break. */
  headline: { en: 'Thinks *big.*|Models *small.*', th: 'คิดการ*ใหญ่*|ด้วยโมเดล*เล็ก*' } as T,
  location: { en: 'Bangkok, Thailand', th: 'กรุงเทพฯ ประเทศไทย' } as T,
  timezone: 'Asia/Bangkok',
  email: 'boat.charunthon@gmail.com',
  photo: a('/images/portrait.jpg'),
  cv: a('/cv.pdf'),
  /** Link shown as "source" in the footer. Point it at this site's repo once it's on GitHub. */
  source: 'https://github.com/chrnthnkmutt',
  socials: [
    { label: 'GitHub', url: 'https://github.com/chrnthnkmutt' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/boatchrnthn' },
    { label: 'Medium', url: 'https://medium.com/@boatchrnthn' },
    { label: 'X', url: 'https://x.com/boatchrnthn' },
    { label: 'Instagram', url: 'https://instagram.com/boatchrnthn' },
    { label: 'Facebook', url: 'https://facebook.com/boatchrnthn' },
  ],
  currently: [
    { en: 'Researching humor in small language models at the KMUTT NLP Lab', th: 'วิจัยอารมณ์ขันในโมเดลภาษาขนาดเล็กที่ NLP Lab มจธ.' },
    { en: 'Gold Microsoft Learn Student Ambassador & Student Tech Lead, Thailand', th: 'Gold Microsoft Learn Student Ambassador และ Student Tech Lead ประเทศไทย' },
    { en: 'Writing about local AI and Python on Medium', th: 'เขียนบทความเรื่อง Local AI และ Python บน Medium' },
  ] as T[],
};

export const about = {
  /** Bold lead-in for the homepage statement paragraph. */
  lead: { en: 'Call me Boat.', th: 'เรียกผมว่าโบ๊ทก็ได้ครับ' } as T,
  /** Short statement shown after the lead on the homepage (the full bio is on the About page). */
  statement: {
    en: "I study Computer Engineering at KMUTT and research small language models, from Thai humor generation to running AI on your own device. As a Gold Microsoft Learn Student Ambassador, I help people across Thailand get hands-on with Data + AI.",
    th: 'ผมเรียนวิศวกรรมคอมพิวเตอร์ที่ มจธ. และวิจัยโมเดลภาษาขนาดเล็ก ตั้งแต่การสร้างมุกตลกภาษาไทยไปจนถึงการรัน AI บนอุปกรณ์ของตัวเอง ในฐานะ Gold Microsoft Learn Student Ambassador ผมช่วยให้ผู้คนทั่วประเทศไทยได้ลงมือเรียนรู้ Data + AI',
  } as T,
  paragraphs: [
    {
      en: 'Charunthon Limseelo (known as Boat) is a Bangkok-based AI researcher, computer engineering student at KMUTT, Apprentice Research Engineer at KBTG, and Gold/Senior Microsoft Student Ambassador. His work centers on small language models (SLMs), local AI deployment, cloud computing, and developer community education across Thailand.',
      th: 'ชลันธร ลิ้มสีโล (โบ๊ท) เป็นนักวิจัย AI ในกรุงเทพฯ นักศึกษาวิศวกรรมคอมพิวเตอร์ที่ มจธ. Apprentice Research Engineer ที่ KBTG และ Gold/Senior Microsoft Student Ambassador งานของเขาเน้นโมเดลภาษาขนาดเล็ก (SLM) การใช้งาน AI บนเครื่องตัวเอง คลาวด์คอมพิวติ้ง และการให้ความรู้แก่ชุมชนนักพัฒนาทั่วประเทศไทย',
    },
  ] as T[],
  /** "Roles & Background" list on the About page. */
  roles: [
    { en: 'Apprentice Research Engineer at KASIKORN Business-Technology Group (KBTG), starting June 2026.', th: 'Apprentice Research Engineer ที่ KASIKORN Business-Technology Group (KBTG) ตั้งแต่มิถุนายน 2026' },
    { en: 'Gold / Senior Microsoft Learn Student Ambassador, writing technical blogs, running sessions, and working on Azure AI and local model experiments.', th: 'Gold / Senior Microsoft Learn Student Ambassador เขียนบล็อกเทคนิค จัดเซสชัน และทดลองด้าน Azure AI และโมเดลที่รันบนเครื่อง' },
    { en: 'Course Instructor for BA355: SMART Responsible AI (BBA) at Thammasat University, starting January 2026.', th: 'ผู้สอนรายวิชา BA355: SMART Responsible AI (BBA) ที่มหาวิทยาลัยธรรมศาสตร์ ตั้งแต่มกราคม 2026' },
    { en: 'Research Assistant in the Research Acceleration Program (NLP) at King Mongkut\'s University of Technology Thonburi (KMUTT), focusing on SLMs, Thai humor generation, and mental health contexts.', th: 'ผู้ช่วยวิจัยในโครงการ Research Acceleration Program (NLP) ที่ มจธ. เน้นโมเดลภาษาขนาดเล็ก การสร้างมุกตลกภาษาไทย และบริบทด้านสุขภาพจิต' },
    { en: 'Earlier experience includes an AI Engineer Intern stint at Bangkok Silicon (early 2026) and public speaking with Google GDGoC and CreatorsGarten.', th: 'ประสบการณ์ก่อนหน้า ได้แก่ AI Engineer Intern ที่ Bangkok Silicon (ต้นปี 2026) และการเป็นวิทยากรกับ Google GDGoC และ CreatorsGarten' },
  ] as T[],
  facts: [
    { k: { en: 'Based', th: 'อยู่ที่' }, v: { en: 'Bangkok, Thailand', th: 'กรุงเทพฯ ประเทศไทย' } },
    { k: { en: 'Studying', th: 'กำลังศึกษา' }, v: { en: 'Computer Engineering, KMUTT', th: 'วิศวกรรมคอมพิวเตอร์ มจธ.' } },
    { k: { en: 'Focus', th: 'สนใจ' }, v: { en: 'Small language models, Data + AI', th: 'โมเดลภาษาขนาดเล็ก, Data + AI' } },
    { k: { en: 'Community', th: 'ชุมชน' }, v: { en: 'Microsoft Learn Student Ambassadors', th: 'Microsoft Learn Student Ambassadors' } },
  ] as { k: T; v: T }[],
  /** Skills, grouped (from the CV). Items are kept in English. */
  toolkit: [
    { group: { en: 'Programming & web', th: 'การเขียนโปรแกรมและเว็บ' }, items: ['Python, SQL, JavaScript (Bun and Node.js based)', 'React, Vite, Tailwind, Sanity, Astro'] },
    { group: { en: 'AI & machine learning', th: 'AI และแมชชีนเลิร์นนิง' }, items: ['Microsoft Foundry, PyTorch, TensorFlow, Unsloth', 'RAG, Agentic AI, Model Fine-tuning', 'Small Language Models (SLMs), MLOps'] },
    { group: { en: 'Integration & APIs', th: 'การเชื่อมต่อและ API' }, items: ['REST APIs, LLM API Development', 'Slack API, Gmail API, n8n Workflow Integration'] },
    { group: { en: 'Data engineering', th: 'วิศวกรรมข้อมูล' }, items: ['Snowflake, Big Data Engineering', 'Data Transformation (PDF to CSV)'] },
    { group: { en: 'Analytics & BI', th: 'การวิเคราะห์และ BI' }, items: ['Power BI, Tableau, RStudio'] },
    { group: { en: 'Cloud & DevOps', th: 'คลาวด์และ DevOps' }, items: ['Microsoft Azure, Google Cloud Platform (GCP)', 'Docker, Kubernetes, Git/GitHub'] },
    { group: { en: 'Tools & automation', th: 'เครื่องมือและระบบอัตโนมัติ' }, items: ['Langflow, Dify, n8n', 'Jupyter/Google Colab, VS Code, Figma, Microsoft 365'] },
    { group: { en: 'Customer-facing', th: 'การทำงานร่วมกับลูกค้า' }, items: ['Requirements Gathering, Solution Prototyping & Demos', 'Technical Writing, Public Speaking', 'Stakeholder Communication, Leadership'] },
    { group: { en: 'Languages', th: 'ภาษา' }, items: ['Thai (Native), English (Fluent)'] },
  ] as { group: T; items: string[] }[],
};

/** `from` may be left empty when the start date isn't known. */
export type Row = { from: string; to: string; title: T; org: T; place: T; note?: T; url?: string; logo?: string; mark?: string };

export const work: Row[] = [
  {
    from: '2026', to: 'now',
    title: { en: 'Apprentice Research Engineer', th: 'วิศวกรวิจัยฝึกหัด (Apprentice)' },
    org: { en: 'KBTG', th: 'กษิกร บิสเนท เทคโนโลยี กรุ๊ป' },
    place: { en: 'Bangkok', th: 'กรุงเทพ' },
    logo: 'kbtg.png',
  },
  {
    from: '2026', to: '2026',
    title: { en: 'Course Instructor', th: 'ผู้สอนรายวิชา' },
    org: { en: 'Thammasat Business School', th: 'คณะพาณิชยศาสตร์และการบัญชี มหาวิทยาลัยธรรมศาสตร์' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: {
      en: "Jan–Mar 2026. Taught the SMART Responsible AI course to Bachelor's of Accountancy students: the process and analytic thinking behind orchestrating prompts and AI tools.",
      th: 'ม.ค.–มี.ค. 2026 สอนรายวิชา SMART Responsible AI ให้นักศึกษาปริญญาตรีสาขาการบัญชี ให้เข้าใจกระบวนการและการคิดเชิงวิเคราะห์ในการออกแบบพรอมต์และใช้เครื่องมือ AI',
    },
    url: 'https://www.tbs.tu.ac.th/',
    logo: 'thammasat-business-school.png',
  },
  {
    from: '2025', to: '2025',
    title: { en: 'Data and AI Engineer Intern', th: 'นักศึกษาฝึกงานวิศวกรข้อมูลและ AI' },
    org: { en: 'Seven Peaks Software', th: 'Seven Peaks Software' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: {
      en: 'Jun–Aug 2025. Supported the design and implementation of scalable data solutions on Snowflake for a variety of client environments, focusing on data & AI implementation and performance. Led migrations from legacy systems to Snowflake for cost-efficient, high-performing analytics.',
      th: 'มิ.ย.–ส.ค. 2025 ร่วมออกแบบและพัฒนาโซลูชันข้อมูลที่ขยายได้บน Snowflake สำหรับลูกค้าหลายราย เน้นการนำ Data & AI ไปใช้งานและการปรับประสิทธิภาพ และนำการย้ายระบบเดิมมาสู่ Snowflake เพื่อแพลตฟอร์มวิเคราะห์ที่คุ้มค่าและเร็วขึ้น',
    },
    url: 'https://sevenpeakssoftware.com/',
    logo: 'seven-peaks.png',
  },
  {
    from: '2024', to: 'now',
    title: { en: 'Research Assistant, AI Research Accelerated Program (RAP)', th: 'ผู้ช่วยวิจัย โครงการ AI Research Accelerated Program (RAP)' },
    org: { en: 'Computer Engineering Department, KMUTT', th: 'ภาควิชาวิศวกรรมคอมพิวเตอร์ มจธ.' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: {
      en: 'Researching humor context in small language models under the supervision of Asst. Prof. Dr. Natthanart Muansuwan.',
      th: 'วิจัยบริบทของอารมณ์ขันในโมเดลภาษาขนาดเล็ก ภายใต้การดูแลของ Asst. Prof. Dr. Natthanart Muansuwan',
    },
    url: 'https://www.cpe.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2023', to: 'now',
    title: { en: 'Gold Microsoft Learn Student Ambassador', th: 'Gold Microsoft Learn Student Ambassador' },
    org: { en: 'Microsoft', th: 'Microsoft' },
    place: { en: 'Thailand', th: 'ประเทศไทย' },
    note: {
      en: 'Technology evangelist, blog contributor and public speaker on Data + AI and its use cases. Representing Thailand as Student Tech Lead.',
      th: 'ผู้เผยแพร่เทคโนโลยี นักเขียนบล็อก และวิทยากรด้าน Data + AI และการนำไปใช้งาน เป็นตัวแทนประเทศไทยในฐานะ Student Tech Lead',
    },
    url: 'https://www.microsoft.com/',
    logo: 'microsoft.svg',
  },
];

export const education: Row[] = [
  {
    from: '', to: 'now',
    title: { en: 'Computer Engineering (International Program)', th: 'วิศวกรรมคอมพิวเตอร์ (หลักสูตรนานาชาติ)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Undergraduate student.', th: 'นักศึกษาระดับปริญญาตรี' },
    url: 'https://www.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
];

export type Publication = {
  year: string;
  /** ISO date when known (talks). */
  date?: string;
  title: string;
  authors: string;
  venue: string;
  type: 'conference' | 'journal' | 'preprint' | 'talk';
  /** For talks: workshop, meetup, conference, webinar. */
  kind?: 'workshop' | 'meetup' | 'conference' | 'webinar';
  featured?: boolean;
  links?: { label: string; url: string }[];
};

const ME = '*Charunthon Limseelo*';

/** Papers and talks, newest first. Put your own name in *asterisks* to bold it. */
export const publications: Publication[] = [
  {
    year: '2026', date: '2026-11-23', type: 'talk', kind: 'conference',
    title: 'Sustainable Linguistic Computing: An Exploratory Cross-Platform Energy Benchmark of a Small Language Model Using Thai as the Test Language',
    authors: ME, venue: 'eNergetics 2026 · Online',
  },
  {
    year: '2026', type: 'conference',
    title: 'Sustainable Linguistic Computing: An Exploratory Cross-Platform Energy Benchmark of a Small Language Model Using Thai as the Test Language',
    authors: 'Nuttanart Muansuwan, *Charunthon Limseelo*, Watin Promfiy, Paweekorn Soratyathorn',
    venue: 'eNergetics 2026',
  },
  {
    year: '2026', date: '2026-10-03', type: 'talk', kind: 'meetup',
    title: 'Making Retro Formula 1 Game with GPT-6 Luna',
    authors: ME, venue: 'OpenAI DevDay Exchange Community: Bangkok',
  },
  {
    year: '2026', date: '2026-06-01', type: 'talk', kind: 'meetup',
    title: 'Local models, developer control, and the future of AI runtimes',
    authors: ME, venue: 'Microsoft Build //localhost:bangkok · SCBX NEXT TECH, Bangkok',
  },
  {
    year: '2026', date: '2026-05-01', type: 'talk', kind: 'webinar',
    title: 'Build Your First Copilot-Powered App with GitHub Copilot SDK',
    authors: ME, venue: 'AgentCamp Bangkok · Pre-recorded session',
  },
  {
    year: '2026', date: '2026-02-01', type: 'talk', kind: 'workshop',
    title: 'Low-to-No-Code Open Source Agentic Solution for Dev & Biz with Langflow',
    authors: ME, venue: 'AgentCon Bangkok · Bangkok',
  },
  {
    year: '2025', date: '2025-10-18', type: 'talk', kind: 'conference',
    title: 'Langflow Quick Looking: It’s No-Code for Business, but why it’s so ‘good’ to Pythonistas',
    authors: ME, venue: 'PyCon 2025 · Bangkok',
    links: [{ label: 'slides', url: 'https://drive.google.com/file/d/1bEe0dqveLs3xvWyy5sxxb6FNjXjuc0TW/view?usp=sharing' }],
  },
  {
    year: '2025', type: 'conference', featured: true,
    title: 'Thai Humor Generation on Small Language Models',
    authors: 'Panjapong Poobancheun, *Charunthon Limseelo*, Nuttanart Muansuwan, Booncharoen Sirinaovakul, Sorawit Chaithong, Kantapat Suwannahong',
    venue: 'ECTI-CON 2025 (IEEE), Chulalongkorn University',
    links: [
      { label: 'doi', url: 'https://doi.org/10.1109/ECTI-CON64996.2025.11100466' },
      { label: 'ieee', url: 'https://ieeexplore.ieee.org/document/11100466' },
    ],
  },
  {
    year: '2025', date: '2025-06-15', type: 'talk', kind: 'meetup',
    title: 'Foundry Local: Another On-device Gen AI Deployment?',
    authors: ME, venue: 'Microsoft Build – After Party Thailand · SCBX NEXT TECH, Siam Paragon',
    links: [{ label: 'event', url: 'https://www.linkedin.com/posts/boatchrnthn_msftstudentambassador-ai-edgeai-activity-7406870555464740865-NRNG' }],
  },
  {
    year: '2025', date: '2025-03-16', type: 'talk', kind: 'webinar',
    title: 'How to Run Reasoning Model Based on Sustainability',
    authors: ME, venue: 'Global AI Bootcamp – Bangkok 2025 · Online',
    links: [{ label: 'video', url: 'https://www.youtube.com/watch?v=X0U-OUkSskA' }],
  },
  {
    year: '2025', date: '2025-03-14', type: 'talk', kind: 'conference', featured: true,
    title: 'Small Language Model: Develop Open-sourced AI to Sustainable Goals',
    authors: ME, venue: 'FOSSASIA 2025 · Bangkok',
    links: [{ label: 'video', url: 'https://www.youtube.com/watch?v=iUTIaJPViYo' }],
  },
  {
    year: '2025', date: '2025-02-22', type: 'talk', kind: 'meetup',
    title: 'AI Guessing Image Game by using p5.js and Ollama',
    authors: ME, venue: 'Creative Coding ตลาดนัดดาต้า by CreatorsGarten · Bangkok',
    links: [{ label: 'video', url: 'https://www.youtube.com/watch?v=ZLOFY67jCuw' }],
  },
  {
    year: '2024', date: '2024-11-30', type: 'talk', kind: 'conference',
    title: 'Perspective in the world of AI through Open-Source Developers',
    authors: ME, venue: 'National Coding Day 2024 · True Digital Park East',
  },
  {
    year: '2024', date: '2024-11-23', type: 'talk', kind: 'conference',
    title: 'Developing Local AI Models with .NET and AutoGen',
    authors: ME, venue: '.NET Conf Thailand 2024 · Seven Peaks',
  },
  {
    year: '2024', date: '2024-10-18', type: 'talk', kind: 'workshop',
    title: 'Mastering Phi-3 Experiments: Innovative Approaches with JavaScript & Ollama',
    authors: ME, venue: 'JavaScript Bangkok 2.0.0 · Microsoft Thailand',
    links: [{ label: 'video', url: 'https://www.youtube.com/watch?v=gJqvzfRhzNc' }],
  },
  {
    year: '2024', date: '2024-05-11', type: 'talk', kind: 'meetup',
    title: 'Building Your Intelligent Web App with Streamlit and Phi-3',
    authors: ME, venue: 'Python Developer Day · SCBX NEXT TECH, Siam Paragon',
  },
  {
    year: '2024', date: '2024-04-20', type: 'talk', kind: 'meetup',
    title: 'Be productive on contributing community and writing a blog using VSCode and Medium',
    authors: ME, venue: 'Student Developer Day 2024 · SCBX NEXT TECH, Siam Paragon',
    links: [{ label: 'event', url: 'https://www.linkedin.com/posts/boatchrnthn_tbt-msftstudentambassadors-activity-7197393277602390017-RRPs' }],
  },
  {
    year: '2024', date: '2024-03-26', type: 'talk', kind: 'conference',
    title: 'Build intelligent apps using Azure AI Services and Machine Learning with Apache Spark',
    authors: ME, venue: 'Global Azure 2024 – Thailand · SCBX NEXT TECH, Siam Paragon',
  },
  {
    year: '2024', date: '2024-03-01', type: 'talk', kind: 'workshop',
    title: 'Getting into Time Series Prediction with Kusto and Azure Data Explorer',
    authors: ME, venue: 'Global AI Bootcamp – Thailand · Microsoft Thailand',
  },
];

export const papers = publications.filter((p) => p.type !== 'talk');
export const talks = publications.filter((p) => p.type === 'talk');

/**
 * Organisations shown in the homepage logo strip.
 * `logo` is a file in public/logos/ (SVG or transparent PNG); `h` is its display height in px. If the file is missing, the name is shown as text.
 * `color` is the brand colour used on hover for text fallbacks.
 */
export const partners: { name: string; url: string; logo: string; color: string; h: number }[] = [
  { name: 'Microsoft', url: 'https://www.microsoft.com/', logo: 'microsoft.svg', color: '#00A4EF', h: 26 },
  { name: 'Google Cloud', url: 'https://cloud.google.com/', logo: 'google-cloud.svg', color: '#4285F4', h: 28 },
  { name: 'Alibaba Cloud', url: 'https://www.alibabacloud.com/', logo: 'alibaba-cloud.svg', color: '#FF6A00', h: 26 },
  { name: 'Seven Peaks Software', url: 'https://sevenpeakssoftware.com/', logo: 'seven-peaks.png', color: '#0B2A52', h: 24 },
  { name: 'Thammasat Business School', url: 'https://www.tbs.tu.ac.th/', logo: 'thammasat-business-school.png', color: '#4481C3', h: 58 },
  { name: 'KBTG', url: 'https://www.kbtg.tech/', logo: 'kbtg.png', color: '#6EC8C8', h: 34 },
];
