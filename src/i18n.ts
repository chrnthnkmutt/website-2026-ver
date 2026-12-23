export const LANGS = ['en', 'th'] as const;
export type Lang = (typeof LANGS)[number];

/** Static paths for the `[...lang]` route segment: English at the root, Thai under /th. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'th' }, props: { lang: 'th' as Lang } },
];

/** Prefix a site path with the language. `href('th', '/about')` → `/th/about`. */
export function href(lang: Lang, path = '/') {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return lang === 'en' ? clean || '/' : `/th${clean}`;
}

/** Swap the language of the current URL path. */
export function switchLang(pathname: string, to: Lang) {
  const bare = pathname.replace(/^\/th(?=\/|$)/, '') || '/';
  return href(to, bare);
}

export const ui = {
  en: {
    nav: {
      about: 'about',
      experience: 'experience',
      projects: 'projects',
      publications: 'publications',
      blog: 'blog',
      miscellaneous: 'miscellaneous',
      contact: 'contact',
    },
    theme: { light: 'light', dark: 'dark' },
    home: {
      index: 'Index',
      currently: 'Currently',
      selected: 'Selected projects',
      writing: 'Recent writing',
      papers: 'Recent publications',
      all: 'see all',
      local: { hello: 'Say hello' },
      cta: 'See my work',
      more: 'Learn more',
      readBlog: 'Read the blog',
      highlightsTitle: 'Get the highlights.',
      prev: 'Previous',
      next: 'Next',
      hl: {
        now: 'Right now',
        talks: ['', ' talks', ' and workshops, from FOSSASIA to PyCon.'],
        clock: ['Based in ', 'Bangkok', '. It is currently'],
        clockTail: 'here.',
        latest: 'Latest note',
        shipped: ['', ' open-source projects', ', from a RAG assistant in Slack to climate forecasting.'],
      },
      stats: { talks: 'talks & workshops', papers: 'research papers', projects: 'open-source projects', years: 'years as a Microsoft Student Ambassador', since: 'since', plus: '+' },
      projectsTitle: 'Selected projects.',
      projectsLead: 'Open-source work, from research collaborations to coursework.',
      allProjects: 'All projects',
      researchTitle: 'Research & talks.',
      researchLead: 'Peer-reviewed research on small language models, and talks across Thailand’s developer community.',
      tabs: { all: 'All', paper: 'Papers', talk: 'Talks', conference: 'Conference', journal: 'Journal', preprint: 'Preprint' },
      allPubs: 'All publications & talks',
      writingTitle: 'Latest writing.',
      closing: ['Let’s make something ', 'careful', '.'],
      partnersLabel: 'Worked & collaborated with',
      closingLead: 'For talks, workshops, research, or a good conversation about small models.',
      cv: 'Download CV',
    },
    about: { title: 'About', roles: 'Roles & Background', facts: 'At a glance', toolkit: 'Toolbox', toolkitLead: 'Tools and technologies I use daily, but not limited to.' },
    experience: { title: 'Experience', education: 'Education', work: 'Work', cv: 'Download CV (PDF)' },
    projects: { title: 'Projects', lead: 'A small, curated archive of things I have designed, built or researched.', role: 'Role', year: 'Year', stack: 'Stack', code: 'Code', back: 'all projects', next: 'next project' },
    publications: { title: 'Publications & talks', lead: 'Peer-reviewed research, plus talks and workshops on AI, data and cloud across Thailand’s tech community.', papers: 'Papers', talks: 'Talks & workshops', year: 'Year', title_: 'Title', venue: 'Venue', type: 'Type', filter: { type: 'Type', year: 'Year', all: 'All', showing: 'Showing', of: 'of', none: 'No talks match these filters.', reset: 'reset', timeline: 'Timeline', hint: 'click a month to filter', talk: 'talk', talksN: 'talks' } },
    blog: { title: 'Blog', lead: 'Notes on AI, Python and the tools I’m trying. Most of my writing lives on Medium.', read: 'min read', back: 'all posts' },
    contact: { title: 'Contact', lead: 'The best way to reach me is email. I usually reply within a few days.', copy: 'copy email', copied: 'copied!', elsewhere: 'Elsewhere', based: 'Based in', email: 'Email me', links: 'Links', more: 'On this site', cv: 'Download CV', open: 'Open to talks, workshops & research' },
    footer: { built: 'Designed and built with Astro, too much Matcha Latte, Lemon Tea, and a lot of overthinking.', updated: 'last updated', commit: 'commit', source: 'source', local: 'local time' },
    lang: 'ภาษาไทย',
  },
  th: {
    nav: {
      about: 'เกี่ยวกับ',
      experience: 'ประสบการณ์',
      projects: 'โปรเจกต์',
      publications: 'ผลงานวิจัย',
      blog: 'บล็อก',
      miscellaneous: 'เบ็ดเตล็ด',
      contact: 'ติดต่อ',
    },
    theme: { light: 'สว่าง', dark: 'มืด' },
    home: {
      index: 'สารบัญ',
      currently: 'ตอนนี้',
      selected: 'โปรเจกต์ที่คัดสรร',
      writing: 'บทความล่าสุด',
      papers: 'ผลงานวิจัยล่าสุด',
      all: 'ดูทั้งหมด',
      local: { hello: 'ทักทาย' },
      cta: 'ดูผลงาน',
      more: 'ดูเพิ่มเติม',
      readBlog: 'อ่านบล็อก',
      highlightsTitle: 'ไฮไลต์',
      prev: 'ก่อนหน้า',
      next: 'ถัดไป',
      hl: {
        now: 'ตอนนี้',
        talks: ['บรรยายและเวิร์กช็อป ', ' ครั้ง', ' ตั้งแต่ FOSSASIA ถึง PyCon'],
        clock: ['ประจำอยู่ที่', 'กรุงเทพฯ', ' ตอนนี้เวลา'],
        clockTail: 'น.',
        latest: 'บันทึกล่าสุด',
        shipped: ['โปรเจกต์โอเพนซอร์ส ', ' ชิ้น', ' ตั้งแต่ผู้ช่วย RAG บน Slack จนถึงการพยากรณ์อุณหภูมิโลก'],
      },
      stats: { talks: 'การบรรยายและเวิร์กช็อป', papers: 'บทความวิจัย', projects: 'โปรเจกต์โอเพนซอร์ส', years: 'ปีกับ Microsoft Learn Student Ambassadors', since: 'ตั้งแต่', plus: '+' },
      projectsTitle: 'โปรเจกต์ที่คัดสรร',
      projectsLead: 'ผลงานโอเพนซอร์ส ตั้งแต่งานวิจัยร่วมจนถึงโปรเจกต์ในรายวิชา',
      allProjects: 'โปรเจกต์ทั้งหมด',
      researchTitle: 'งานวิจัยและการบรรยาย',
      researchLead: 'งานวิจัยด้านโมเดลภาษาขนาดเล็ก และการบรรยายในคอมมูนิตี้นักพัฒนาของไทย',
      tabs: { all: 'ทั้งหมด', paper: 'บทความวิจัย', talk: 'การบรรยาย', conference: 'ประชุมวิชาการ', journal: 'วารสาร', preprint: 'ฉบับร่าง' },
      allPubs: 'ผลงานวิจัยและการบรรยายทั้งหมด',
      writingTitle: 'บทความล่าสุด',
      closing: ['มาสร้างอะไรที่', 'ประณีต', 'ด้วยกัน'],
      partnersLabel: 'เคยร่วมงานกับ',
      closingLead: 'ชวนไปบรรยาย จัดเวิร์กช็อป ทำวิจัย หรือแค่คุยเรื่องโมเดลเล็ก ๆ กันก็ได้',
      cv: 'ดาวน์โหลด CV',
    },
    about: { title: 'เกี่ยวกับ', roles: 'บทบาทและประวัติ', facts: 'ข้อมูลโดยย่อ', toolkit: 'เครื่องมือที่ใช้', toolkitLead: 'เครื่องมือและเทคโนโลยีที่ใช้เป็นประจำ แต่ไม่จำกัดแค่นี้' },
    experience: { title: 'ประสบการณ์', education: 'การศึกษา', work: 'การทำงาน', cv: 'ดาวน์โหลด CV (PDF)' },
    projects: { title: 'โปรเจกต์', lead: 'คลังผลงานที่คัดมาแล้ว ทั้งงานออกแบบ งานพัฒนา และงานวิจัย', role: 'บทบาท', year: 'ปี', stack: 'เครื่องมือ', code: 'โค้ด', back: 'โปรเจกต์ทั้งหมด', next: 'โปรเจกต์ถัดไป' },
    publications: { title: 'ผลงานวิจัยและการบรรยาย', lead: 'งานวิจัยที่ผ่านการพิจารณา รวมถึงการบรรยายและเวิร์กช็อปด้าน AI ข้อมูล และคลาวด์ในคอมมูนิตี้เทคของไทย', papers: 'บทความวิจัย', talks: 'การบรรยายและเวิร์กช็อป', year: 'ปี', title_: 'ชื่อเรื่อง', venue: 'แหล่งตีพิมพ์', type: 'ประเภท', filter: { type: 'ประเภท', year: 'ปี', all: 'ทั้งหมด', showing: 'แสดง', of: 'จาก', none: 'ไม่พบการบรรยายที่ตรงกับตัวกรอง', reset: 'ล้างตัวกรอง', timeline: 'ไทม์ไลน์', hint: 'คลิกที่เดือนเพื่อกรอง', talk: 'การบรรยาย', talksN: 'การบรรยาย' } },
    blog: { title: 'บล็อก', lead: 'บันทึกเรื่อง AI, Python และเครื่องมือที่กำลังลองใช้ บทความส่วนใหญ่อยู่บน Medium', read: 'นาทีในการอ่าน', back: 'บทความทั้งหมด' },
    contact: { title: 'ติดต่อ', lead: 'ติดต่อทางอีเมลสะดวกที่สุด ปกติจะตอบกลับภายในไม่กี่วัน', copy: 'คัดลอกอีเมล', copied: 'คัดลอกแล้ว!', elsewhere: 'ช่องทางอื่น', based: 'อยู่ที่', email: 'ส่งอีเมลหาผม', links: 'ลิงก์', more: 'ในเว็บไซต์นี้', cv: 'ดาวน์โหลด CV', open: 'ยินดีรับงานบรรยาย เวิร์กชอป และวิจัย' },
    footer: { built: 'ออกแบบและพัฒนาด้วย Astro , มัจฉะลาเต้, ชามะนาว, และความคิดมากเกินไปนิดหน่อย', updated: 'อัปเดตล่าสุด', commit: 'คอมมิต', source: 'ซอร์สโค้ด', local: 'เวลาท้องถิ่น' },
    lang: 'English',
  },
} as const;
