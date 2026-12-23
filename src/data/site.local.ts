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
  cv: '/downloads/CurriculumVitae.pdf',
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
export type Row = { from: string; to: string; title: T; org: T; place: T; note?: T; points?: { en: string[]; th: string[] }; url?: string; logo?: string; mark?: string };

export const work: Row[] = [
  {
    from: '2026', to: 'now',
    title: { en: 'Guest Lecturer (CPE101 – Engineering Exploration)', th: 'อาจารย์พิเศษ (CPE101 – Engineering Exploration)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Sep 2026 – present', th: 'ก.ย. 2026 – ปัจจุบัน' },
    points: {
      en: [
        'Taught around 160 freshmen the foundations of building a chatbot or chat pipeline connected to a model through an OpenAI-compatible API, using the low-code platform Langflow, and showed how the pipeline works',
      ],
      th: [
        'สอนนักศึกษาปี 1 ราว 160 คนเรื่องพื้นฐานการสร้างแชตบอตหรือ chat pipeline ที่เชื่อมกับโมเดลผ่าน API ที่เข้ากันได้กับ OpenAI โดยใช้แพลตฟอร์ม low-code อย่าง Langflow และสาธิตการทำงานของไปป์ไลน์',
      ],
    },
    url: 'https://www.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2026', to: 'now',
    title: { en: 'Apprentice Research Engineer', th: 'วิศวกรวิจัยฝีกหัด (Apprentice Research Engineer)' },
    org: { en: 'KASIKORN Business-Technology Group (KBTG)', th: 'บริษัท กษิกร บิสเนท เทคโนโลยี กรุ๊ป (KBTG)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jun 2026 – present', th: 'มิ.ย. 2026 – ปัจจุบัน' },
    points: {
      en: [
        'Research and build document intelligence solutions for information extraction (IE) and OCR, covering document verification for temple personnel opening bank accounts and bank statement tables for account and credit card applications',
        'Develop Python API pipelines with Gemini models that OCR document images into structured data mapped to target columns, reducing manual data entry for bank employees',
        'Evaluate outputs with auto-built dictionaries from OCR results checked within their own columns, and dual checks of predicted values against labeled images',
      ],
      th: [
        'วิจัยและพัฒนาโซลูชัน document intelligence สำหรับ information extraction (IE) และ OCR ครอบคลุมการตรวจเอกสารของพระและบุคลากรวัดที่เปิดบัญชีธนาคาร และตารางจาก statement ธนาคารสำหรับการสมัครบัญชีและบัตรเครดิต',
        'พัฒนาไปป์ไลน์ Python API ด้วยโมเดล Gemini ที่ OCR ภาพเอกสารเป็นข้อมูลโครงสร้างตามคอลัมน์เป้าหมาย ลดการคีย์ข้อมูลของพนักงานธนาคาร',
        'ประเมินผลด้วยดิกชันนารีที่สร้างอัตโนมัติจากผล OCR เพื่อตรวจค่าภายในคอลัมน์ของตัวเอง และตรวจซ้ำสองทางระหว่างค่าที่ทำนายกับภาพที่ติดป้ายกำกับ',
      ],
    },
    logo: 'kbtg.png',
  },
  {
    from: '2026', to: 'now',
    title: { en: 'Product Manager (University AI Product)', th: 'Product Manager (ผลิตภัณฑ์ AI ของมหาวิทยาลัย)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jun 2026 – present', th: 'มิ.ย. 2026 – ปัจจุบัน' },
    points: {
      en: [
        'Led MOD-SA, a student assistant chatbot for university students, answering questions on admissions, general information, tuition costs and scholarships',
        'Managed a team of 6 juniors while contributing hands-on to the data ingestion and RAG pipeline, running models locally with Ollama',
      ],
      th: [
        'นำทีม MOD-SA แชตบอตผู้ช่วยนักศึกษาที่ตอบคำถามเรื่องการรับสมัคร ข้อมูลทั่วไป ค่าเล่าเรียน ข้อมูลตารางการเรียน และทุนการศึกษา',
        'บริหารทีมรุ่นน้อง 6 คน พร้อมลงมือพัฒนาไปป์ไลน์การนำเข้าข้อมูลและ RAG โดยรันโมเดลบนเครื่องด้วย Ollama',
      ],
    },
    url: 'https://www.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2026', to: 'now',
    title: { en: 'Course Instructor (BA355: SMART Responsible AI for BBA)', th: 'ผู้สอนรายวิชา (BA355: SMART Responsible AI for BBA)' },
    org: { en: 'Thammasat University', th: 'มหาวิทยาลัยธรรมศาสตร์' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jan 2026 – present', th: 'ม.ค. 2026 – ปัจจุบัน' },
    points: {
      en: [
        'Conducted lectures on the importance of AI and best practices for solving business problems',
        'Focused specifically on Bachelor of Business Administration students, engaging them with the use of AI in the business world, including building their own solution as a capstone project',
      ],
      th: [
        'บรรยายเรื่องความสำคัญของ AI และแนวปฏิบัติที่ดีในการแก้ปัญหาทางธุรกิจ',
        'เน้นนักศึกษาระดับปริญญาตรีสาขาบริหารธุรกิจ ให้เห็นการใช้ AI ในโลกธุรกิจ รวมถึงการสร้างโซลูชันของตัวเองเป็นโปรเจกต์ปิดท้ายรายวิชา',
      ],
    },
    url: 'https://www.tbs.tu.ac.th/',
    logo: 'thammasat-business-school.png',
  },
  {
    from: '2026', to: '2026',
    title: { en: 'AI Engineer Intern', th: 'นักศึกษาฝึกงานวิศวกร AI' },
    org: { en: 'Bangkok Silicon Solutions (BKS)', th: 'บริษัท Bangkok Silicon Solutions (BKS)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jan–Mar 2026', th: 'ม.ค.–มี.ค. 2026' },
    points: {
      en: [
        'Designed and created traditional and generative AI solutions for public and private sectors',
        'Implemented High-Level Architecture Prototype and Mockup Solution, with AI integration for customer pre- and post-technical sales success',
      ],
      th: [
        'ออกแบบและพัฒนาโซลูชัน AI ทั้งแบบดั้งเดิมและ Generative AI สำหรับภาครัฐและเอกชน',
        'สร้างต้นแบบสถาปัตยกรรมระดับสูงและ mockup ของโซลูชัน พร้อมนำ AI เข้ามาช่วยงานก่อนและหลังการขายเชิงเทคนิค',
      ],
    },
    logo: 'bangkok-silicon.png',
  },
  {
    from: '2025', to: '2025',
    title: { en: 'Data and AI Engineer Intern', th: 'นักศึกษาฝึกงานวิศวกรข้อมูลและ AI' },
    org: { en: 'Seven Peaks Software', th: 'Seven Peaks Software' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jun–Aug 2025', th: 'มิ.ย.–ส.ค. 2025' },
    points: {
      en: [
        'Designed and created Generative AI solutions for internal products and partner organizations',
        'Implemented High-Level Architecture using Snowflake Cortex AI and low-code platforms (n8n, Langflow)',
        'Highlight project: automated lead qualification processes to streamline sales evaluation',
      ],
      th: [
        'ออกแบบและพัฒนาโซลูชัน Generative AI สำหรับผลิตภัณฑ์ภายในและองค์กรพันธมิตร',
        'สร้างสถาปัตยกรรมระดับสูงด้วย Snowflake Cortex AI และแพลตฟอร์ม low-code (n8n, Langflow)',
        'โปรเจกต์เด่นคือการทำ lead qualification อัตโนมัติเพื่อให้ทีมขายประเมินได้เร็วขึ้น',
      ],
    },
    url: 'https://sevenpeakssoftware.com/',
    logo: 'seven-peaks.png',
  },
  {
    from: '2025', to: '2025',
    title: { en: 'Super AI Engineer Apprentice (Season 5, Level 2)', th: 'Super AI Engineer Apprentice (Season 5, Level 2)' },
    org: { en: 'Artificial Intelligence Association of Thailand (AIAT)', th: 'สมาคมปัญญาประดิษฐ์ประเทศไทย (AIAT)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Jun–Jul 2025', th: 'มิ.ย.–ก.ค. 2025' },
    points: {
      en: [
        'Participated in intensive AI training and development, specializing in advanced machine learning applications and generative AI frameworks',
        'Collaborated with industry experts and peers to design, train, and deploy scalable AI models, applying best practices in data engineering and MLOps',
      ],
      th: [
        'เข้าร่วมการอบรมและพัฒนา AI เข้มข้น เน้นแอปพลิเคชันแมชชีนเลิร์นนิงขั้นสูงและเฟรมเวิร์ก Generative AI',
        'ทำงานร่วมกับผู้เชี่ยวชาญในอุตสาหกรรมและเพื่อนร่วมโครงการเพื่อออกแบบ ฝึก และ deploy โมเดล AI ที่ขยายได้ ด้วยแนวปฏิบัติที่ดีด้านวิศวกรรมข้อมูลและ MLOps',
      ],
    },
    logo: 'aiat.png',
  },
  {
    from: '2024', to: '2026',
    title: { en: 'Research Assistant, Research Acceleration Program (NLP)', th: 'ผู้ช่วยวิจัย โครงการ Research Acceleration Program (NLP)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Nov 2024 – May 2026', th: 'พ.ย. 2024 – พ.ค. 2026' },
    points: {
      en: [
        'Conducted research on Small Language Models (SLMs) capabilities & optimization in humor and mental health contexts',
        'Focused specifically on Humor Generation Finetuning within the Thai context and published findings at ECTI-CON 2025 (Chulalongkorn University)',
      ],
      th: [
        'วิจัยความสามารถและการปรับแต่งโมเดลภาษาขนาดเล็ก (SLM) ในบริบทของอารมณ์ขันและสุขภาพจิต',
        'เน้นการ fine-tune เพื่อสร้างมุกตลกในบริบทภาษาไทย และตีพิมพ์ผลงานที่ ECTI-CON 2025 (จุฬาลงกรณ์มหาวิทยาลัย)',
      ],
    },
    url: 'https://www.cpe.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2023', to: '2023',
    title: { en: 'Teaching Assistant (UX/UI Course)', th: 'ผู้ช่วยสอน (วิชา UX/UI)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Aug–Dec 2023', th: 'ส.ค.–ธ.ค. 2023' },
    points: {
      en: [
        'Assisted the course lecturer and conducted tutoring sessions for special UI topics',
      ],
      th: [
        'ช่วยอาจารย์ผู้สอนและจัดติวหัวข้อพิเศษด้าน UI',
      ],
    },
    url: 'https://www.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2023', to: 'now',
    title: { en: 'Microsoft Student Ambassador (Gold/Senior)', th: 'Microsoft Student Ambassador (Gold/Senior)' },
    org: { en: 'Microsoft', th: 'Microsoft' },
    place: { en: 'Remote / Hybrid', th: 'Remote / Hybrid' },
    note: { en: 'Apr 2023 – present', th: 'เม.ย. 2023 – ปัจจุบัน' },
    points: {
      en: [
        'Authored technical blogs (via Medium) and conducted sessions on new Microsoft and open-source technologies',
        'Created opportunities to bring tech and AI solutions to the community through sessions, content and events',
        'Contributed to Azure AI and Microsoft Foundry models research experiments and community building',
      ],
      th: [
        'เขียนบล็อกเทคนิค (ผ่าน Medium) และจัดเซสชันเกี่ยวกับเทคโนโลยีใหม่ของ Microsoft และโอเพนซอร์ส',
        'สร้างโอกาสนำเทคโนโลยีและโซลูชัน AI สู่ชุมชนผ่านเซสชัน เนื้อหา และกิจกรรม และ',
        'ร่วมการทดลองวิจัยโมเดลบน Azure AI และ Microsoft Foundry รวมถึงสร้างชุมชน',
      ],
    },
    url: 'https://www.microsoft.com/',
    logo: 'microsoft.svg',
  },
];

export const education: Row[] = [
  {
    from: '2022', to: '2026',
    title: { en: 'Bachelor of Engineering in Computer Engineering (International Program)', th: 'วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์ (หลักสูตรนานาชาติ)' },
    org: { en: "King Mongkut's University of Technology Thonburi (KMUTT)", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
    place: { en: 'Bangkok', th: 'กรุงเทพฯ' },
    note: { en: 'Aug 2022 – May 2026', th: 'ส.ค. 2022 – พ.ค. 2026' },
    points: {
      en: [
        'Relevant coursework: Data Models, MLOps, Big Data Engineering, Database Systems, Data Mining, Text Analytics, Software Engineering, Operating Systems, Business Intelligence, Humanities Computing',
        'Total GPAX: 3.35 (Second Class Honor)',
      ],
      th: [
        'รายวิชาที่เกี่ยวข้อง: Data Models, MLOps, Big Data Engineering, Database Systems, Data Mining, Text Analytics, Software Engineering, Operating Systems, Business Intelligence, Humanities Computing',
        'เกรดเฉลี่ยสะสม (GPAX): 3.35 (เกียรตินิยมอันดับ 2)',
      ],
    },
    url: 'https://www.kmutt.ac.th/',
    logo: 'kmutt.png',
  },
  {
    from: '2010', to: '2022',
    title: { en: 'Science and Mathematics (Modern Language, Regular Program)', th: 'วิทยาศาสตร์-คณิตศาสตร์ (ภาษาสมัยใหม่ หลักสูตรปกติ)' },
    org: { en: 'Assumption College Samutprakarn', th: 'โรงเรียนอัสสัมชัญสมุทรปราการ' },
    place: { en: 'Samut Prakan', th: 'สมุทรปราการ' },
    note: { en: 'May 2010 – Feb 2022', th: 'พ.ค. 2010 – ก.พ. 2022' },
    logo: 'assumption-college.png',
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
