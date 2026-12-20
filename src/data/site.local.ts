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
  /** Thai spelling not on the old site — replace th with the correct Thai name. */
  name: { en: 'Charunthon Limseelo', th: 'Charunthon Limseelo' } as T,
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
  /** Bold lead-in for the homepage statement paragraph (followed by paragraphs[0]). */
  lead: { en: 'Call me Boat.', th: 'เรียกผมว่าโบ๊ทก็ได้ครับ' } as T,
  /** Short statement shown after the lead on the homepage (the full bio is on the About page). */
  statement: {
    en: "I study Computer Engineering at KMUTT and research small language models, from Thai humor generation to running AI on your own device. As a Gold Microsoft Learn Student Ambassador, I help people across Thailand get hands-on with Data + AI.",
    th: 'ผมเรียนวิศวกรรมคอมพิวเตอร์ที่ มจธ. และวิจัยโมเดลภาษาขนาดเล็ก ตั้งแต่การสร้างมุกตลกภาษาไทยไปจนถึงการรัน AI บนอุปกรณ์ของตัวเอง ในฐานะ Gold Microsoft Learn Student Ambassador ผมช่วยให้ผู้คนทั่วประเทศไทยได้ลงมือเรียนรู้ Data + AI',
  } as T,
  paragraphs: [
    {
      en: "My name is Charunthon Limseelo, and you can call me Boat. I'm a Computer Engineering (International Program) student at King Mongkut's University of Technology Thonburi. My research focuses on Small Language Models for AI applications, including Meta's Llama and Microsoft's Phi, applying them to real-world scenarios and recommending suitable models for specific use cases.",
      th: 'ผมชื่อ Charunthon Limseelo เรียกผมว่าโบ๊ทก็ได้ครับ ตอนนี้เป็นนักศึกษาวิศวกรรมคอมพิวเตอร์ (หลักสูตรนานาชาติ) มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี งานวิจัยของผมเน้นเรื่องโมเดลภาษาขนาดเล็ก (SLM) สำหรับงาน AI เช่น Llama ของ Meta และ Phi ของ Microsoft โดยนำไปใช้กับสถานการณ์จริง และแนะนำโมเดลที่เหมาะกับแต่ละการใช้งาน',
    },
    {
      en: 'Currently, I am a Gold Microsoft Learn Student Ambassador and Student Tech Lead in Thailand. My main role is to be a technology evangelist, blog contributor and public speaker, engaging people to learn about new innovations and technologies, particularly in Data + AI and their use cases. I work not only with Azure services but also with on-edge devices like small language models.',
      th: 'ปัจจุบันผมเป็น Gold Microsoft Learn Student Ambassador และ Student Tech Lead ประเทศไทย บทบาทหลักคือเป็นผู้เผยแพร่เทคโนโลยี เขียนบล็อก และเป็นวิทยากร ชวนให้ผู้คนได้เรียนรู้นวัตกรรมและเทคโนโลยีใหม่ ๆ โดยเฉพาะด้าน Data + AI และการนำไปใช้งาน ไม่ได้ทำแค่กับบริการของ Azure แต่รวมถึงอุปกรณ์ปลายทางอย่างโมเดลภาษาขนาดเล็กด้วย',
    },
    {
      en: "I'm a researcher at the NLP Lab under the Research Accelerated Program at KMUTT, working on humor context in small language models under the supervision of Asst. Prof. Dr. Natthanart Muansuwan.",
      th: 'ผมเป็นนักวิจัยที่ NLP Lab ภายใต้โครงการ Research Accelerated Program ของ มจธ. ศึกษาเรื่องบริบทของอารมณ์ขันในโมเดลภาษาขนาดเล็ก ภายใต้การดูแลของ Asst. Prof. Dr. Natthanart Muansuwan',
    },
    {
      en: 'Previously, I was a Google Developer Student at GDSC KMUTT as an event speaker, presenting many cases based on Google Cloud Platform features. I left this role in 2022 to continue with MLSA.',
      th: 'ก่อนหน้านี้ผมเป็น Google Developer Student ที่ GDSC KMUTT ในฐานะวิทยากร นำเสนอกรณีศึกษาจากฟีเจอร์ของ Google Cloud Platform และออกจากบทบาทนี้ในปี 2022 เพื่อมาทำ MLSA ต่อ',
    },
    {
      en: 'In my spare time, I write tech blogs for organizations like KBTG, Spark Tech Thailand, Azure Community Thailand, CreatorsGarten, Microsoft and BornToDev. I also collaborated with The Parliament in the first half of 2024. Beyond AI, I have experience in Azure cloud computing, data engineering, and electrical analysis for sustainable energy applications.',
      th: 'ในเวลาว่าง ผมเขียนบล็อกเทคโนโลยีให้กับองค์กรอย่าง KBTG, Spark Tech Thailand, Azure Community Thailand, CreatorsGarten, Microsoft และ BornToDev และเคยร่วมงานกับรัฐสภาในช่วงครึ่งแรกของปี 2024 นอกจากด้าน AI แล้ว ผมยังมีประสบการณ์ด้าน Azure Cloud Computing วิศวกรรมข้อมูล และการวิเคราะห์ระบบไฟฟ้าเพื่อพลังงานที่ยั่งยืน',
    },
  ] as T[],
  /** Shown under "Off the clock" on the About page. */
  offClock: [
    { en: 'Tech blogging for KBTG, Spark Tech Thailand, CreatorsGarten, BornToDev and more', th: 'เขียนบล็อกเทคโนโลยีให้ KBTG, Spark Tech Thailand, CreatorsGarten, BornToDev และอื่น ๆ' },
    { en: 'Speaking at community events, from PyCon to .NET Conf Thailand', th: 'เป็นวิทยากรในงานชุมชน ตั้งแต่ PyCon ถึง .NET Conf Thailand' },
    { en: 'Collaborated with The Parliament, first half of 2024', th: 'ร่วมงานกับรัฐสภา ช่วงครึ่งแรกของปี 2024' },
  ] as T[],
  facts: [
    { k: { en: 'Based', th: 'อยู่ที่' }, v: { en: 'Bangkok, Thailand', th: 'กรุงเทพฯ ประเทศไทย' } },
    { k: { en: 'Studying', th: 'กำลังศึกษา' }, v: { en: 'Computer Engineering, KMUTT', th: 'วิศวกรรมคอมพิวเตอร์ มจธ.' } },
    { k: { en: 'Focus', th: 'สนใจ' }, v: { en: 'Small language models, Data + AI', th: 'โมเดลภาษาขนาดเล็ก, Data + AI' } },
    { k: { en: 'Community', th: 'ชุมชน' }, v: { en: 'Microsoft Learn Student Ambassadors', th: 'Microsoft Learn Student Ambassadors' } },
  ] as { k: T; v: T }[],
  /** Skills, grouped. Items are kept in English. */
  toolkit: [
    {
      group: { en: 'Programming & development', th: 'การเขียนโปรแกรมและพัฒนา' },
      items: [
        'Python, JavaScript, TypeScript, C, C#, R, HTML5, CSS3',
        'React, Next.js, Node.js, .NET, TailwindCSS',
        'MongoDB, MySQL, Supabase, Firebase, Databricks',
        'Git, Docker, VS Code',
      ],
    },
    {
      group: { en: 'Cloud & AI platforms', th: 'คลาวด์และแพลตฟอร์ม AI' },
      items: [
        'Azure Machine Learning, Azure Databricks, Azure AI Foundry',
        'Small language models (Phi, Llama, Qwen), Ollama, Streamlit',
        'Microsoft Foundry Local, ONNX Runtime optimization',
        'ETL pipelines, Power BI, Microsoft Fabric, data lakes',
      ],
    },
    {
      group: { en: 'Research & analytics', th: 'งานวิจัยและการวิเคราะห์' },
      items: [
        'Time series analysis: SARIMA for temperature anomaly prediction',
        'NLP research: humor context in small language models',
        'Electrical analysis: thermal imaging for circuits, Proteus, Arduino, FLUKE',
      ],
    },
    {
      group: { en: 'Environment', th: 'สภาพแวดล้อมการทำงาน' },
      items: [
        'Windows with WSL, Linux',
        'VS Code, Jupyter Notebooks',
        'Git, GitHub · npm, pip, conda',
      ],
    },
  ] as { group: T; items: string[] }[],
};

/** `from` may be left empty when the start date isn't known. */
export type Row = { from: string; to: string; title: T; org: T; place: T; note?: T; url?: string; logo?: string; mark?: string };

export const work: Row[] = [
  {
    from: '2026', to: 'now',
    title: { en: 'Research Engineer', th: 'วิศวกรวิจัย' },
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
