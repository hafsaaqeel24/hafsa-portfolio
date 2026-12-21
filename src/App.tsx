import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, Download,
  Github, Linkedin, Mail, Menu, MoveUpRight, X,
} from 'lucide-react';

type GalleryItem = { src: string; alt: string; caption: string };
type Project = {
  slug: string; title: string; eyebrow: string; category: string; status: string;
  summary: string; short: string; image: string; alt: string; technologies: string[];
  live?: string; github?: string; problem: string; approach: string;
  contribution: string; details: string[]; gallery: GalleryItem[];
};

const projects: Project[] = [
  {
    slug: 'productpulse', title: 'ProductPulse', eyebrow: '01 / Product engineering',
    category: 'Feedback intelligence', status: 'Personal project',
    short: 'A product-analytics inbox that turns customer signals into a focused roadmap.',
    summary: 'A feedback workspace for capturing, classifying, and moving product signals through a clear team workflow.',
    image: '/images/projects/productpulse/dashboard.png', alt: 'ProductPulse feedback dashboard with inbox, analytics, and status summary',
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini / heuristic classification'],
    live: 'https://productpulse-sigma.vercel.app/', github: 'https://github.com/hafsaaqeel24/productpulse',
    problem: 'Teams receive bug reports, feature requests, and general feedback in scattered forms. It is difficult to spot urgent themes and understand what has moved from a new signal toward delivery.',
    approach: 'ProductPulse brings the feedback inbox and its triage workflow together. Each item can be reviewed with sentiment and priority context, searched and filtered, discussed, and advanced through New, Under review, Planned, In development, and Completed.',
    contribution: 'Designed and built the product workflow as a personal project, including the feedback workspace, analytics, classification path, comments and internal notes, CSV export, and role-aware data access.',
    details: ['Authenticated persistence with Supabase tables and PostgreSQL.', 'Row-level security policies and audit events support role-aware data access.', 'Classification can use Gemini or a deterministic heuristic fallback, as documented in the repository.'],
    gallery: [{ src: '/images/projects/productpulse/dashboard.png', alt: 'ProductPulse dashboard screenshot supplied by Hafsa', caption: 'ProductPulse — feedback intelligence dashboard' }],
  },
  {
    slug: 'safelens', title: 'SafeLens', eyebrow: '02 / Security & AI',
    category: 'AI media intelligence', status: 'Personal project',
    short: 'A privacy review workspace for sensitive findings in uploaded media.',
    summary: 'An authenticated media workspace designed around private uploads, server-side analysis, review states, and traceable activity.',
    image: '/images/projects/safelens/dashboard.png', alt: 'SafeLens media intelligence workspace with asset queue and privacy findings',
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Private Storage', 'Edge Functions', 'Gemini API'],
    live: 'https://safelens-ai-media-intelligence.vercel.app/', github: 'https://github.com/hafsaaqeel24/safelens-ai-media-intelligence',
    problem: 'Media handling can surface personal or sensitive information, while teams still need a way to review assets and keep a record of what happened.',
    approach: 'SafeLens organizes private media uploads, server-side Gemini analysis, privacy findings, asset review states, and audit activity in one authenticated workspace.',
    contribution: 'Built the authenticated workspace and its analysis/review flow, including private storage, database-backed asset states and findings, row-level security policies, Edge Function diagnostics, and audit activity.',
    details: ['Credentials for analysis stay server-side in the Edge Function path.', 'The design emphasizes least-privilege access, traceable actions, and clear feedback when processing fails.', 'The supplied dashboard image is the project visual; the live deployment and repository are linked above.'],
    gallery: [{ src: '/images/projects/safelens/dashboard.png', alt: 'SafeLens dashboard screenshot supplied by Hafsa', caption: 'SafeLens — media review workspace' }],
  },
  {
    slug: 'psyshield', title: 'PsyShield', eyebrow: '03 / Final-year design project',
    category: 'Explainable multimodal scam detection', status: 'In progress · 2026–2027',
    short: 'A team project exploring scam detection across text, audio, image, and video.',
    summary: 'PsyShield is a final-year design project focused on detecting long-running scams across multiple media types.',
    image: '/images/projects/psyshield/main-screen.jpeg', alt: 'PsyShield mobile entry screen from the supplied project designs',
    technologies: ['Multimodal AI', 'Audio module', 'Database layer'],
    problem: 'Long-running scams can unfold across channels and media formats, making isolated signals harder to assess in context.',
    approach: 'The team is building an AI system intended to detect scam patterns across text, audio, images, and video. This is an in-progress project; the screens shown are the supplied project visuals and do not imply that every planned capability is complete.',
    contribution: 'Team project. Hafsa contributes to the audio module and database layer.',
    details: ['Status: final-year design project for 2026–2027.', 'The supplied visuals show the entry screen, a risk-score screen, and a scan-report screen.', 'No public demo or repository URL was supplied, so none is linked here.'],
    gallery: [
      { src: '/images/projects/psyshield/main-screen.jpeg', alt: 'PsyShield app entry screen', caption: 'Entry experience' },
      { src: '/images/projects/psyshield/risk-score.jpeg', alt: 'PsyShield scam risk score screen', caption: 'Risk-score concept screen' },
      { src: '/images/projects/psyshield/scan-report.jpeg', alt: 'PsyShield scan report with explanatory sections', caption: 'Scan-report concept screen' },
    ],
  },
  {
    slug: 'energy-aware-mtd', title: 'Energy-Aware Moving Target Defense', eyebrow: '04 / Applied research',
    category: 'SDN security research', status: 'Co-authored paper · Under review',
    short: 'An SDN security framework combining network path shuffling with energy-aware port sleep.',
    summary: 'A research project exploring a more energy-aware Moving Target Defense approach in a software-defined network.',
    image: '/images/projects/energy-aware-mtd/topology.jpg', alt: 'Network topology diagram for the SDN Moving Target Defense project',
    technologies: ['Ryu', 'Mininet', 'Software-defined networking', 'Moving Target Defense'],
    problem: 'Moving Target Defense can add uncertainty for an attacker, while a network testbed also has an energy footprint worth considering.',
    approach: 'The framework shuffles network paths and puts low-traffic ports to sleep. In a three-switch emulated testbed, the CV reports up to 50% estimated energy savings with 0% packet loss.',
    contribution: 'Co-author of the paper and contributor to an SDN security framework built with Ryu and Mininet. The paper is under review; it is not presented as published.',
    details: ['Evaluation described in the CV: a three-switch emulated testbed.', 'Reported result: up to 50% estimated energy savings with 0% packet loss in that testbed.', 'No public paper, demo, or repository URL was supplied.'],
    gallery: [
      { src: '/images/projects/energy-aware-mtd/topology.jpg', alt: 'SDN network topology diagram showing controller, switches, and hosts', caption: 'Emulated SDN topology' },
      { src: '/images/projects/energy-aware-mtd/emtd-output.jpg', alt: 'Terminal output from the energy-aware Moving Target Defense emulation', caption: 'Emulation output' },
    ],
  },
  {
    slug: 'carbon-aware-advisor', title: 'Carbon-Aware Human Activity Advisor', eyebrow: '05 / Applied machine learning',
    category: 'Carbon-aware scheduling', status: 'Co-authored paper · Submitted',
    short: 'A machine-learning-backed scheduler connecting Pakistan grid carbon intensity with practical activity timing.',
    summary: 'An applied research project combining hourly carbon-intensity prediction with a scheduler that accounts for PKR savings and load-shedding awareness.',
    image: '/images/projects/carbon-aware-advisor/dashboard.png', alt: 'Carbon-aware activity advisor dashboard with carbon-intensity prediction and schedule',
    technologies: ['Python', 'Random Forest', 'Flask', 'Applied machine learning'],
    problem: 'People need practical ways to make energy-aware choices that reflect local grid conditions and daily constraints, not carbon data in isolation.',
    approach: 'The work trained a Random Forest on 8,760 hourly Pakistan grid carbon-intensity observations and built a Flask scheduler with PKR savings and load-shedding awareness.',
    contribution: 'Co-author of the submitted research and builder of the scheduler. The CV reports 28.8% lower MAE than a linear baseline for the trained model.',
    details: ['Model evaluation: 28.8% lower MAE than a linear baseline on the described dataset.', 'The paper was submitted to an Elsevier journal; it is not presented as published or accepted.', 'No public paper, demo, or repository URL was supplied.'],
    gallery: [
      { src: '/images/projects/carbon-aware-advisor/dashboard.png', alt: 'Carbon-aware advisor dashboard showing historical carbon intensity and forecast', caption: 'Carbon-intensity view' },
      { src: '/images/projects/carbon-aware-advisor/schedule-summary.png', alt: 'Carbon-aware scheduler summary with recommended schedule and estimated savings', caption: 'Recommended schedule summary' },
      { src: '/images/projects/carbon-aware-advisor/schedule-detail.png', alt: 'Carbon-aware activity scheduler with recommended activity time slots', caption: 'Scheduler detail view' },
    ],
  },
];

const skillGroups = [
  { label: 'Programming', items: ['Python', 'C++', 'JavaScript', 'TypeScript'] },
  { label: 'Product & frontend', items: ['React', 'MERN', 'REST-oriented application design', 'User workflows', 'Feedback triage', 'Analytics'] },
  { label: 'AI & data', items: ['Machine learning', 'Random Forest', 'Sentiment classification', 'Priority classification', 'Explainability'] },
  { label: 'Security & cloud', items: ['Cybersecurity', 'Networking', 'AWS', 'Zero Trust', 'Endpoint security', 'Supabase Auth / PostgreSQL / RLS', 'Private Storage', 'Audit logs'] },
  { label: 'Tools', items: ['Git', 'Linux', 'Ryu', 'Mininet', 'Flask'] },
];

const research = [
  { n: '01', title: 'Energy-Aware Moving Target Defense for SDN', status: 'Under review', kind: 'Co-author', copy: 'Path shuffling and low-traffic port sleep in an SDN security framework, evaluated in a three-switch emulated testbed.', href: '/projects/energy-aware-mtd' },
  { n: '02', title: 'Carbon-Aware Human Activity Advisor', status: 'Submitted', kind: 'Co-author', copy: 'Hourly Pakistan grid carbon-intensity modelling paired with a practical activity scheduler.', href: '/projects/carbon-aware-advisor' },
];

function routeProject(): Project | undefined {
  const slug = window.location.pathname.replace(/\/$/, '').split('/').pop();
  return window.location.pathname.startsWith('/projects/') ? projects.find((project) => project.slug === slug) : undefined;
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : 0.62, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function Header({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const links = compact ? [{ label: 'All work', href: '/#work' }, { label: 'About', href: '/#about' }, { label: 'Contact', href: '/#contact' }] : [{ label: 'About', href: '#about' }, { label: 'Work', href: '#work' }, { label: 'Research', href: '#research' }, { label: 'Experience', href: '#experience' }];
  return <header className="site-header"><a className="wordmark" href="/" aria-label="Hafsa Aqeel home"><span className="wordmark-icon">H<span>.</span></span><span className="wordmark-name">HAFSA AQEEL<small>SOFTWARE ENGINEER</small></span></a><nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">{links.map((link) => <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}<a className="nav-cv" href="/downloads/hafsa-cv.pdf" download="hafsa-cv.pdf">CV <Download size={14} /></a></nav><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button></header>;
}

function SectionLabel({ n, children }: { n: string; children: ReactNode }) { return <div className="section-label"><span>{n}</span><i />{children}</div>; }
function Tag({ children }: { children: ReactNode }) { return <span className="tag">{children}</span>; }
function OrbArt() { return <div className="hero-art" aria-hidden="true"><div className="art-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="core"><div className="core-line" /><div className="core-monogram">HA</div><span className="core-dot" /></div><span className="art-code code-one">01 / THINK</span><span className="art-code code-two">SIGNAL → SYSTEM</span><span className="art-code code-three">SECURE BY DESIGN</span><span className="crosshair cross-one">+</span><span className="crosshair cross-two">+</span></div>; }

function HomePage() {
  return <><Header /><main>
    <section className="hero" id="top"><div className="hero-copy"><div className="availability"><span className="status-dot" /> KARACHI, PAKISTAN <b>·</b> SOFTWARE ENGINEERING</div><p className="hero-pretitle">INTELLIGENCE, SECURITY & PRODUCT THINKING</p><h1>Building intelligent experiences.<br /><em>Engineering a more secure</em><br />digital future.</h1><p className="hero-intro">I’m Hafsa Aqeel, a software engineering student building full-stack products and exploring the intersection of AI, cybersecurity, and applied research.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a><a className="button button-quiet" href="/downloads/hafsa-cv.pdf" download="hafsa-cv.pdf">Download CV <Download size={16} /></a></div><div className="hero-bottomline"><span>BE SOFTWARE ENGINEERING · NEDUET</span><span>2023 — 2027</span></div></div><OrbArt /><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a></section>

    <section className="about section-pad" id="about"><div className="section-head"><SectionLabel n="01">A little about me</SectionLabel><span className="section-index">PROFILE / 01</span></div><div className="about-grid"><Reveal><h2>Curiosity for complex systems.<br /><span>Care for useful outcomes.</span></h2></Reveal><Reveal delay={0.12}><div className="about-copy"><p>I’m a final-year Software Engineering student at NED University of Engineering and Technology. I like working where a clear user need meets a technically interesting problem.</p><p>That has led me from building feedback and privacy-review products to applied work in network security and machine learning. I care about the full path: understanding the signal, shaping a thoughtful workflow, and engineering something people can use.</p><div className="about-facts"><div><span>EDUCATION</span><strong>BE Software Engineering</strong></div><div><span>FOCUS</span><strong>AI/ML · Cybersecurity · Product</strong></div><div><span>CGPA</span><strong>3.70 / 4.00</strong></div></div></div></Reveal></div></section>

    <section className="work section-pad" id="work"><div className="section-head"><SectionLabel n="02">Selected work</SectionLabel><span className="section-index">PRODUCTS & RESEARCH / 05</span></div><div className="work-intro"><h2>Ideas made <em>tangible.</em></h2><p>Product workflows, security questions, and applied research—grounded in the problems each project set out to explore.</p></div><div className="project-list">{projects.map((project, index) => <Reveal key={project.slug} delay={index * 0.035}><a className="project-row" href={`/projects/${project.slug}`}><div className="project-thumb"><img src={project.image} alt={project.alt} loading="lazy" /><span className="thumb-open"><ArrowUpRight size={19} /></span></div><div className="project-row-copy"><span className="project-eyebrow">{project.eyebrow}</span><h3>{project.title}</h3><p>{project.short}</p><div className="project-meta"><Tag>{project.category}</Tag><span>{project.status}</span></div></div><div className="project-arrow"><ArrowUpRight size={21} /></div></a></Reveal>)}</div></section>

    <section className="research section-pad" id="research"><div className="section-head"><SectionLabel n="03">Research & inquiry</SectionLabel><span className="section-index">APPLIED RESEARCH / 02</span></div><div className="research-heading"><h2>Questions worth<br /><em>testing.</em></h2><p>Applied research gives me a way to take a technical question beyond the prototype—through a method, an evaluation, and an honest account of what the results do and do not show.</p></div><div className="research-list">{research.map((item) => <a className="research-item" href={item.href} key={item.n}><span className="research-num">{item.n}</span><div><div className="research-meta"><span>{item.kind}</span><span className="status-outline">{item.status}</span></div><h3>{item.title}</h3><p>{item.copy}</p></div><ArrowUpRight className="research-arrow" size={21} /></a>)}</div><p className="research-note">Publication status shown as stated in my CV. No unpublished manuscript is presented as published.</p></section>

    <section className="skills section-pad" id="skills"><div className="section-head"><SectionLabel n="04">Tools & capabilities</SectionLabel><span className="section-index">VERIFIED SKILLS / CV</span></div><div className="skills-intro"><h2>A toolkit built<br />for <em>the problem.</em></h2><p>Skills are listed from my CV rather than assigned arbitrary proficiency scores.</p></div><div className="skill-groups">{skillGroups.map((group, index) => <Reveal key={group.label} delay={index * 0.05}><div className="skill-group"><span className="skill-label">0{index + 1} / {group.label}</span><div className="skill-tags">{group.items.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div></div></Reveal>)}</div></section>

    <section className="experience section-pad" id="experience"><div className="section-head"><SectionLabel n="05">The path so far</SectionLabel><span className="section-index">EDUCATION & EXPERIENCE</span></div><div className="experience-grid"><h2>Built on learning.<br /><em>Shaped by practice.</em></h2><div className="timeline">
      <Reveal><article className="timeline-item"><span className="timeline-date">JUL — AUG 2026</span><div><h3>Cloud Engineering Intern</h3><p className="timeline-org">Instec Digital Systems · Karachi</p><p>Worked on Chrome Enterprise Premium deployments, including Zero Trust access and endpoint security. Prepared a deployment project plan for a banking-environment rollout.</p></div></article></Reveal>
      <Reveal delay={0.08}><article className="timeline-item"><span className="timeline-date">2023 — 2027</span><div><h3>BE Software Engineering</h3><p className="timeline-org">NED University of Engineering and Technology</p><p>Final-year undergraduate studies · CGPA 3.70 / 4.00.</p></div></article></Reveal>
      <Reveal delay={0.14}><article className="timeline-item"><span className="timeline-date">CERTIFICATION</span><div><h3>ISC2 Certified in Cybersecurity</h3><p className="timeline-org">ISC2 · CC</p><p>Also completed an AWS Educate eight-course cloud learning path spanning compute, storage, networking, databases, security, and serverless.</p></div></article></Reveal>
      <Reveal delay={0.2}><article className="timeline-item"><span className="timeline-date">COMMUNITY</span><div><h3>Technical & volunteer work</h3><p className="timeline-org">AWS Community Day · GDG on Campus NEDUET</p><p>Supported event logistics at AWS Community Day at MAJU University and served as a technical team member with GDG on Campus NEDUET.</p></div></article></Reveal>
    </div></div></section>

    <section className="proof section-pad" id="achievements"><div className="section-head"><SectionLabel n="06">Selected milestones</SectionLabel><span className="section-index">A FEW VERIFIED SIGNALS</span></div><div className="proof-grid"><div><strong>3.70<span>/4.00</span></strong><p>Undergraduate CGPA<br />NEDUET</p></div><div><strong>02</strong><p>Applied research projects<br />with distinct submission statuses</p></div><div><strong>CC</strong><p>ISC2 Certified in Cybersecurity<br />professional certification</p></div><div><strong>08</strong><p>AWS Educate courses<br />cloud learning path</p></div></div></section>

    <section className="contact section-pad" id="contact"><div className="contact-inner"><SectionLabel n="07">Start a conversation</SectionLabel><p className="contact-kicker">OPEN TO THOUGHTFUL COLLABORATION</p><h2>Let’s build something<br /><em>meaningful.</em></h2><p className="contact-copy">For engineering opportunities, research conversations, or a good technical question, I’d be glad to hear from you.</p><div className="contact-actions"><a className="button button-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=aqeelhafsa572%40gmail.com&su=Portfolio%20inquiry" target="_blank" rel="noreferrer">Email Hafsa <Mail size={17} /></a><a className="button button-outline" href="https://linkedin.com/in/hafsa-aqeel-739240271" target="_blank" rel="noreferrer">Connect on LinkedIn <Linkedin size={16} /></a></div><a className="contact-email" href="mailto:aqeelhafsa572@gmail.com">AQEELHAFSA572@GMAIL.COM</a></div><div className="contact-mark" aria-hidden="true">HA<span>·</span></div></section>
  </main><Footer /></>;
}

function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  useEffect(() => { document.title = `${project.title} — Hafsa Aqeel`; window.scrollTo(0, 0); }, [project]);
  return <><Header compact /><main className="case-page"><section className="case-hero"><a className="back-link" href="/#work"><ArrowLeft size={15} /> Back to selected work</a><p className="project-eyebrow">{project.eyebrow} <span>·</span> {project.status}</p><h1>{project.title}</h1><p className="case-deck">{project.summary}</p><div className="case-actions">{project.live && <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Live project <MoveUpRight size={16} /></a>}{project.github && <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Repository <MoveUpRight size={15} /></a>}</div><div className="case-hero-image"><img src={project.image} alt={project.alt} /></div></section>
    <section className="case-overview"><div className="case-section-title"><SectionLabel n="01">Project context</SectionLabel><span className="section-index">{project.category.toUpperCase()}</span></div><div className="case-two-col"><div><h2>{project.problem}</h2></div><div className="case-copy"><div className="case-copy-block"><span>THE APPROACH</span><p>{project.approach}</p></div><div className="case-copy-block"><span>MY CONTRIBUTION</span><p>{project.contribution}</p></div></div></div></section>
    <section className="case-details"><div className="case-details-main"><SectionLabel n="02">Implementation notes</SectionLabel><h2>Thoughtful by<br /><em>design.</em></h2><ul className="detail-list">{project.details.map((detail) => <li key={detail}><Check size={16} /><span>{detail}</span></li>)}</ul></div><aside className="case-stack"><span className="stack-heading">TECHNOLOGIES & METHODS</span><div className="stack-tags">{project.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div><div className="stack-status"><span>PROJECT STATUS</span><strong>{project.status}</strong></div></aside></section>
    <section className="case-gallery"><div className="case-section-title"><SectionLabel n="03">Project visuals</SectionLabel><span className="section-index">SUPPLIED PROJECT IMAGES / {String(project.gallery.length).padStart(2, '0')}</span></div><div className={`gallery-grid ${project.gallery.length === 1 ? 'gallery-single' : ''}`}>{project.gallery.map((image, imageIndex) => <figure className={project.gallery.length > 1 && imageIndex === 0 ? 'gallery-feature' : ''} key={image.src}><div className="gallery-frame"><img src={image.src} alt={image.alt} loading="lazy" /></div><figcaption><span>{String(imageIndex + 1).padStart(2, '0')}</span>{image.caption}</figcaption></figure>)}</div></section>
    <nav className="case-pagination" aria-label="Project navigation"><a href={`/projects/${previous.slug}`}><span><ArrowLeft size={15} /> PREVIOUS PROJECT</span><strong>{previous.title}</strong></a><a href={`/projects/${next.slug}`}><span>NEXT PROJECT <ArrowRight size={15} /></span><strong>{next.title}</strong></a></nav>
  </main><Footer /></>;
}

function NotFound() { return <><Header compact /><main className="not-found"><span>404 / NOT FOUND</span><h1>This project isn’t here.</h1><p>Try the selected work index instead.</p><a className="button button-primary" href="/#work">Back to selected work <ArrowRight size={17} /></a></main><Footer /></>; }
function Footer() { return <footer className="footer"><a className="wordmark" href="/" aria-label="Hafsa Aqeel home"><span className="wordmark-icon">H<span>.</span></span><span className="wordmark-name">HAFSA AQEEL<small>SOFTWARE ENGINEER</small></span></a><p>Thoughtful software. Secure systems. Useful ideas.</p><div className="footer-links"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=aqeelhafsa572%40gmail.com&su=Portfolio%20inquiry" target="_blank" rel="noreferrer" aria-label="Compose an email to Hafsa in Gmail"><Mail size={17} /></a><a href="https://linkedin.com/in/hafsa-aqeel-739240271" target="_blank" rel="noreferrer" aria-label="Hafsa on LinkedIn"><Linkedin size={17} /></a><a href="/downloads/hafsa-cv.pdf" download="hafsa-cv.pdf" aria-label="Download CV"><Download size={17} /></a></div><span className="footer-copy">© {new Date().getFullYear()} HAFSA AQEEL</span></footer>; }

export default function App() {
  const project = routeProject();
  const isProjectRoute = window.location.pathname.startsWith('/projects/');
  const isHome = window.location.pathname === '/' || window.location.pathname === '';
  useEffect(() => { if (isHome) document.title = 'Hafsa Aqeel — Software Engineer'; }, [isHome]);
  return <AnimatePresence mode="wait"><motion.div key={project?.slug ?? (isHome ? 'home' : 'not-found')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>{project ? <CaseStudy project={project} /> : isHome ? <HomePage /> : isProjectRoute ? <NotFound /> : <NotFound />}</motion.div></AnimatePresence>;
}
