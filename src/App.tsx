import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Github, Linkedin, Mail, Menu, X, Sparkles,
  Terminal, Database, BrainCircuit, Workflow,
  GraduationCap, Award, Copy, Layers3
} from "lucide-react";
import Companion from "./components/Companion";

const projects = [
  {
    number: "01", name: "AgenticHub", type: "AI PRODUCT / FULL STACK",
    description: "A multi-tenant agentic automation platform where people create intelligent workflows using natural language. Built around dynamic workflow generation, sub-agents, webhook routing and Agentic RAG.",
    stack: ["FastAPI", "LangGraph", "LangChain", "Composio", "MongoDB", "React"],
    href: "https://agentichub-frontend.vercel.app/", action: "Explore product", featured: true, visual: "agent"
  },
  {
    number: "02", name: "RAG & Agentic RAG Document Chat", type: "LLM ENGINEERING",
    description: "A document chat application with switchable RAG and Agentic RAG pipelines, two embedding models, MongoDB Atlas Vector Search and LLM-based reranking.",
    stack: ["Python", "FastAPI", "LangChain", "MongoDB Atlas", "Cohere", "OpenRouter"],
    href: "https://github.com/muhammadraza30", action: "Explore GitHub", featured: true, visual: "rag"
  },
  {
    number: "03", name: "Pearls AQI Predictor", type: "MACHINE LEARNING / MLOPS",
    description: "An automated air-quality forecasting system with a complete ML lifecycle, feature store, model registry and scheduled CI/CD pipelines. The top three models reached an R² of 92% and RMSE of 1.13.",
    stack: ["Python", "FastAPI", "Scikit-learn", "Hopsworks", "GitHub Actions"],
    href: "https://mraza-aqi-predictor.streamlit.app", repo: "https://github.com/muhammadraza30/pearls-aqi-predictor", action: "Live forecast", featured: true, visual: "aqi"
  },
  {
    number: "04", name: "Disaster Prediction System", type: "APPLIED MACHINE LEARNING",
    description: "A disaster-risk classification dashboard built on EM-DAT records, with feature engineering and model evaluation. Random Forest achieved 89% accuracy.",
    stack: ["Python", "Scikit-learn", "Random Forest", "Pandas", "React"],
    href: "https://github.com/muhammadraza30", action: "Explore GitHub", featured: false, visual: "data"
  },
  {
    number: "05", name: "Push Notification System", type: "BACKEND / REAL-TIME",
    description: "A multi-device notification service using Firebase for delivery and RabbitMQ for offline message queuing, packaged into Dockerized services.",
    stack: ["Node.js", "Express", "PostgreSQL", "Firebase", "RabbitMQ", "Docker"],
    href: "https://github.com/muhammadraza30/push-notification-app", action: "View repository", featured: false, visual: "notify"
  },
  {
    number: "06", name: "Google Forms Auto Filler Bot", type: "PYTHON / BROWSER AUTOMATION",
    description: "A Selenium automation utility that submits Google Forms from CSV data, handles five different question types and prevents duplicate entries.",
    stack: ["Python", "Selenium", "CSV"],
    href: "https://github.com/muhammadraza30", action: "Explore GitHub", featured: false, visual: "notify"
  },
  {
    number: "07", name: "CHARSE — Real-time Chat", type: "JAVA / NETWORK PROGRAMMING",
    description: "A LAN-based messaging application with private and group conversations, authentication and live user search, implemented with Java socket programming.",
    stack: ["Java", "Socket Programming", "OOP"],
    href: "https://github.com/muhammadraza30/Charse-A-Chatting-App", action: "View repository", featured: false, visual: "chat"
  }
];

const skillGroups = [
  { icon: Code2, title: "Backend engineering", note: "Designing dependable services and APIs", skills: ["FastAPI", "Node.js", "Express.js", "Fastify", "REST APIs", "WebSockets", "JWT Authentication"] },
  { icon: Layers3, title: "Frontend development", note: "Interfaces that feel considered", skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
  { icon: BrainCircuit, title: "AI & LLM engineering", note: "Building useful intelligence into products", skills: ["LangChain", "LangGraph", "Agentic AI", "RAG", "Agentic RAG", "Prompt Engineering", "Context Engineering"] },
  { icon: Database, title: "Data & machine learning", note: "From raw data to useful predictions", skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "Feature Engineering", "Model Evaluation", "Hopsworks"] },
  { icon: Workflow, title: "Data & infrastructure", note: "Connecting systems and shipping reliably", skills: ["PostgreSQL", "MongoDB", "MySQL", "Docker", "GitHub Actions", "RabbitMQ", "Postman", "Swagger"] }
];

const experience = [
  { role: "Data Science Intern", company: "10Pearls", place: "Karachi, Pakistan", period: "DEC 2025 — FEB 2026", points: ["Built an end-to-end machine learning pipeline covering ingestion, cleaning, feature engineering, training and deployment.", "Architected serverless inference infrastructure and GitHub Actions CI/CD, reducing deployment time by 40%.", "Used Hopsworks for feature storage and model training; translated model outputs into business insights."] },
  { role: "Backend Engineer Trainee", company: "360XpertSolutions", place: "Karachi, Pakistan", period: "APR 2025 — MAY 2025", points: ["Built Node.js CRUD applications using ORM and MVC patterns, with REST APIs consumed by frontend clients.", "Integrated PostgreSQL and MongoDB, added WebSocket-based real-time communication and containerized services with Docker."] }
];


const techLinks: Record<string, { url: string; slug?: string }> = {
  "FastAPI": {url:"https://fastapi.tiangolo.com/",slug:"fastapi"},
  "Node.js": {url:"https://nodejs.org/docs/latest/api/",slug:"nodedotjs"},
  "Express.js": {url:"https://expressjs.com/",slug:"express"},
  "Fastify": {url:"https://fastify.dev/",slug:"fastify"},
  "REST APIs": {url:"https://developer.mozilla.org/en-US/docs/Web/HTTP",slug:"openapiinitiative"},
  "WebSockets": {url:"https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",slug:"socketdotio"},
  "JWT Authentication": {url:"https://jwt.io/introduction",slug:"jsonwebtokens"},
  "React.js": {url:"https://react.dev/",slug:"react"},
  "Next.js": {url:"https://nextjs.org/docs",slug:"nextdotjs"},
  "TypeScript": {url:"https://www.typescriptlang.org/docs/",slug:"typescript"},
  "Tailwind CSS": {url:"https://tailwindcss.com/docs",slug:"tailwindcss"},
  "HTML": {url:"https://developer.mozilla.org/en-US/docs/Web/HTML",slug:"html5"},
  "CSS": {url:"https://developer.mozilla.org/en-US/docs/Web/CSS",slug:"css"},
  "LangChain": {url:"https://docs.langchain.com/",slug:"langchain"},
  "LangGraph": {url:"https://docs.langchain.com/oss/python/langgraph/overview",slug:"langgraph"},
  "Composio": {url:"https://docs.composio.dev/",slug:"composio"},
  "Agentic AI": {url:"https://www.langchain.com/agents",slug:"openai"},
  "RAG": {url:"https://docs.langchain.com/oss/python/langchain/rag",slug:"readthedocs"},
  "Agentic RAG": {url:"https://docs.langchain.com/oss/python/langchain/rag",slug:"langchain"},
  "Prompt Engineering": {url:"https://platform.openai.com/docs/guides/prompt-engineering",slug:"openai"},
  "Context Engineering": {url:"https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",slug:"anthropic"},
  "Python": {url:"https://docs.python.org/3/",slug:"python"},
  "Scikit-learn": {url:"https://scikit-learn.org/stable/",slug:"scikitlearn"},
  "Pandas": {url:"https://pandas.pydata.org/docs/",slug:"pandas"},
  "NumPy": {url:"https://numpy.org/doc/",slug:"numpy"},
  "Feature Engineering": {url:"https://www.hopsworks.ai/dictionary/feature-engineering",slug:"kaggle"},
  "Model Evaluation": {url:"https://scikit-learn.org/stable/modules/model_evaluation.html",slug:"scikitlearn"},
  "Hopsworks": {url:"https://docs.hopsworks.ai/",slug:"hopsworks"},
  "PostgreSQL": {url:"https://www.postgresql.org/docs/",slug:"postgresql"},
  "MongoDB": {url:"https://www.mongodb.com/docs/",slug:"mongodb"},
  "MySQL": {url:"https://dev.mysql.com/doc/",slug:"mysql"},
  "Docker": {url:"https://docs.docker.com/",slug:"docker"},
  "GitHub Actions": {url:"https://docs.github.com/en/actions",slug:"githubactions"},
  "RabbitMQ": {url:"https://www.rabbitmq.com/docs",slug:"rabbitmq"},
  "Postman": {url:"https://learning.postman.com/docs/",slug:"postman"},
  "Swagger": {url:"https://swagger.io/docs/",slug:"swagger"},
  "Cohere": {url:"https://docs.cohere.com/",slug:"cohere"},
  "OpenRouter": {url:"https://openrouter.ai/docs",slug:"openrouter"},
  "Firebase": {url:"https://firebase.google.com/docs",slug:"firebase"},
  "Selenium": {url:"https://www.selenium.dev/documentation/",slug:"selenium"},
  "CSV": {url:"https://developer.mozilla.org/en-US/docs/Web/HTTP",slug:"files"},
  "Java": {url:"https://docs.oracle.com/en/java/",slug:"openjdk"},
  "Socket Programming": {url:"https://docs.oracle.com/javase/tutorial/networking/sockets/",slug:"socketdotio"},
  "OOP": {url:"https://docs.oracle.com/javase/tutorial/java/concepts/",slug:"openjdk"}
};
function TechLink({ name }: { name: string }) {
  const tech = techLinks[name] ?? { url: "https://developer.mozilla.org/" };
  const safeUrl = tech.url;
  return <div className="tech-item">
    <a className="tech-icon-link" href={safeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} official website`} title={`${name} official website`}>
      {tech.slug ? <><img src={`https://cdn.simpleicons.org/${tech.slug}`} alt="" loading="lazy" onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement?.classList.add("icon-fallback"); }} /><Code2 className="tech-icon-fallback" size={16} aria-hidden="true" /></> : <Code2 size={16} aria-hidden="true" />}
    </a>
    <a className="tech-name-link" href={safeUrl} target="_blank" rel="noopener noreferrer" title={`Read ${name} documentation`}>{name}<ArrowUpRight size={10} aria-hidden="true" /></a>
  </div>;
}

const navItems = [{ label: "Work", href: "#work" }, { label: "About", href: "#about" }, { label: "Experience", href: "#experience" }, { label: "Contact", href: "#contact" }];

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  return <div className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <div className="section-heading-row"><h2>{title}</h2>{note && <p>{note}</p>}</div>
  </div>;
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "agent") return <div className="visual-agent">
    <div className="agent-top"><span>AGENTIC WORKFLOW</span><span className="live-pill">● LIVE</span></div>
    <div className="workflow-canvas">
      <div className="workflow-node trigger"><span>↳</span><b>Prompt</b><small>Natural language</small></div>
      <div className="workflow-line" />
      <div className="workflow-node brain"><span>✳</span><b>Agent</b><small>Plan · reason</small></div>
      <div className="workflow-line" />
      <div className="workflow-node tool"><span>⌘</span><b>Tools</b><small>Execute</small></div>
    </div>
    <div className="agent-bottom"><span>LANGGRAPH ORCHESTRATION</span><span>↗</span></div>
  </div>;
  if (type === "rag") return <div className="visual-rag">
    <div className="rag-sidebar"><i /><i /><i /><i /></div><div className="rag-content"><div className="rag-doc"><span>PDF</span><b>research-notes.pdf</b><small>12 pages · indexed</small></div><div className="rag-question">How does the agent decide when to retrieve?</div><div className="rag-answer"><span>AI RESPONSE</span><i /><i /><i /></div><div className="rag-chips"><b>RAG</b><b>AGENTIC RAG</b><b>RERANKING</b></div></div>
  </div>;
  if (type === "aqi") return <div className="visual-aqi"><div className="aqi-top"><span>KARACHI · AIR QUALITY</span><span>96H FORECAST</span></div><div className="aqi-main"><div className="aqi-gauge"><strong>42</strong><small>GOOD</small></div><div className="aqi-chart"><div className="chart-label">PREDICTED AQI</div><svg viewBox="0 0 240 100" role="img" aria-label="AQI forecast trend"><path d="M0 74 C28 64 35 28 62 42 S98 76 126 53 S162 22 184 37 S212 58 240 18" fill="none" stroke="#C66A42" strokeWidth="3" strokeLinecap="round"/><path d="M0 74 C28 64 35 28 62 42 S98 76 126 53 S162 22 184 37 S212 58 240 18 L240 100 L0 100Z" fill="url(#aqiFill)" opacity=".22"/><defs><linearGradient id="aqiFill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#C66A42"/><stop offset="1" stopColor="#C66A42" stopOpacity="0"/></linearGradient></defs></svg><div className="chart-axis"><span>NOW</span><span>+24H</span><span>+48H</span><span>+96H</span></div></div></div></div>;
  if (type === "data") return <div className="visual-data"><div className="data-grid">{Array.from({length: 36}, (_, i) => <i key={i} style={{ opacity: .2 + ((i * 17) % 70) / 100 }} />)}</div><div className="data-caption"><span>EM-DAT DATASET</span><b>Predictive insights</b></div></div>;
  if (type === "notify") return <div className="visual-notify"><div className="notify-bell">⌁</div><div className="notify-card"><span>DELIVERY PIPELINE</span><b>Message queued</b><small>RabbitMQ → Firebase</small><div className="notify-progress"><i /></div></div><div className="notify-status">● ALL SYSTEMS CONNECTED</div></div>;
  return <div className="visual-chat"><div className="chat-head"><span>CHARSE / ROOM 01</span><i>● CONNECTED</i></div><div className="chat-bubble left">Hey, are you online?</div><div className="chat-bubble right">Yes, just joined.</div><div className="chat-bubble left short">Great 👋</div><div className="chat-footer">MESSAGE ENCRYPTED LOCALLY</div></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "muhammadraza3009@gmail.com";

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return <div className="site-shell">
    <div className="grain" aria-hidden="true" />
    <header className="site-nav">
      <a className="brand" href="#top" aria-label="Muhammad Raza home"><span className="brand-mark">mr<span>.</span></span><span className="brand-name">Muhammad Raza</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {navItems.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <a className="nav-resume" href="/Muhammad%20Raza%20CV%202026.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} /></a>
      </nav>
      <button className="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}><span className="availability-dot" /> OPEN TO SOFTWARE & AI ENGINEERING OPPORTUNITIES</motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>SOFTWARE ENGINEER <span>×</span> AI ENGINEER <span>×</span> DATA SCIENTIST</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [.22, 1, .36, 1], delay: .18 }}>I create<br /><em>digital</em> experiences<br />that <span className="hero-underlined">matter.</span></motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .42 }}>I’m Muhammad Raza — a Computer Science graduate and engineer working across backend systems, applied AI, machine learning and full-stack products.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .54 }}>
            <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
            <a className="text-link" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
            <a className="text-link resume-quick-link" href="/Muhammad%20Raza%20CV%202026.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={16} /></a>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .32 }}>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-stamp"><span>BUILT WITH</span><b>curiosity.</b><i>EST. 2022</i></div>
          <div className="art-core"><div className="core-grid" /><div className="core-shape"><span /><span /><span /></div><div className="core-caption"><small>THINK</small><b>→ BUILD →</b><small>ITERATE</small></div></div>
          <div className="floating-note note-top"><Sparkles size={14} /><span>Ideas into systems</span></div>
          <div className="floating-note note-bottom"><Terminal size={14} /><span>ship(); repeat();</span></div>
          <div className="art-index">24°51' N<br />67°00' E</div>
        </motion.div>
        <div className="hero-bottom"><span>KARACHI, PAKISTAN</span><a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={13} /></a><span>AVAILABLE FOR REMOTE / ONSITE</span></div>
      </section>

      <section className="signal-strip"><div className="signal-item"><strong>3.86<span>/4.00</span></strong><small>ACADEMIC CGPA</small></div><div className="signal-item"><strong>40<span>%</span></strong><small>FASTER DEPLOYMENTS</small></div><div className="signal-item"><strong>5<span>×</span></strong><small>CONSECUTIVE MERIT SCHOLARSHIPS</small></div><div className="signal-item"><strong>01</strong><small>HACKATHON FIRST PLACE</small></div></section>

      <section id="about" className="about-section section-wrap section-space">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Engineering with<br /><em>intention.</em></>} note="A curious engineer who enjoys turning messy problems into clear, useful systems." />
        <div className="about-grid">
          <div className="about-photo-wrap"><img className="about-photo" src="/Raza.jpg" alt="Muhammad Raza" loading="lazy" /><div className="photo-label"><span>MUHAMMAD RAZA</span><small>SOFTWARE ENGINEER</small></div><span className="photo-index">01 / 04</span></div>
          <div className="about-copy"><p className="about-lead">I’m interested in the space where <em>engineering, data and intelligence</em> meet.</p><p>I completed my BS in Computer Science from Iqra University in September 2026 with a CGPA of 3.86/4.00. My work spans backend engineering, full-stack product development, machine learning and agentic AI.</p><p>I care about more than getting something to run. I like understanding the system behind it, making the architecture intentional and shipping an experience people can actually use.</p><div className="about-facts"><div><span>01</span><b>Systems thinker</b><small>Architecture before shortcuts</small></div><div><span>02</span><b>Product minded</b><small>Useful beats complicated</small></div><div><span>03</span><b>Always learning</b><small>Currently self-learning AWS</small></div></div><a className="inline-link" href="https://www.linkedin.com/in/muhammad-raza4000ba241/" target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={15} /></a></div>
        </div>
      </section>

      <section id="work" className="work-section section-wrap section-space">
        <SectionHeading eyebrow="SELECTED WORK / 2024—2026" title={<>A few things I’ve<br /><em>made real.</em></>} note="From agentic automation and retrieval systems to production-minded ML pipelines and real-time applications." />
        <div className="project-grid">
          {projects.map((project, index) => <motion.article className={project.featured ? "project-card featured" : "project-card"} key={project.number} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay: (index % 2) * .08 }}>
            <div className="project-visual"><ProjectVisual type={project.visual} /><span className="project-number">{project.number}</span></div>
            <div className="project-meta"><span>{project.type}</span><span>0{index + 1} / 07</span></div>
            <h3>{project.name}</h3><p>{project.description}</p>
            <div className="tag-list">{project.stack.map(tag => <TechLink key={tag} name={tag} />)}</div>
            <div className="project-links">{project.href && <a href={project.href} target="_blank" rel="noreferrer">{project.action} <ArrowUpRight size={15} /></a>}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Source code <Github size={14} /></a>}{!project.href && <span className="private-note">Project details available on request</span>}</div>
          </motion.article>)}
        </div>
        <div className="work-footnote"><span>MORE EXPERIMENTS & CODE</span><a href="https://github.com/muhammadraza30" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15} /></a></div>
      </section>

      <section id="experience" className="experience-section section-wrap section-space">
        <SectionHeading eyebrow="WHERE I’VE BEEN" title={<>Experience that<br /><em>shapes perspective.</em></>} note="Learning by building with teams, real constraints and real users." />
        <div className="experience-list">{experience.map((item, index) => <motion.div className="experience-row" key={item.company} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}><div className="experience-date">{item.period}</div><div className="experience-main"><div className="experience-title"><div className="experience-identity"><img className="experience-logo" src={item.company === "10Pearls" ? "/10pearls.jpeg" : "/360xpertsolutions.jpeg"} alt={`${item.company} logo`} loading="lazy" /><div><h3>{item.role}</h3><span>{item.company} · {item.place}</span></div></div><BriefcaseBusiness size={19} /></div><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></motion.div>)}</div>
      </section>

      <section id="capabilities" className="skills-section section-wrap section-space">
        <SectionHeading eyebrow="THE TOOLKIT" title={<>Things I’m good<br /><em>at building.</em></>} note="A practical toolkit across the product lifecycle, from data and APIs to interfaces and intelligent workflows." />
        <div className="skills-grid">{skillGroups.map((group, index) => <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><div className="skill-card-top"><group.icon size={20} strokeWidth={1.6} /><span>0{index + 1}</span></div><h3>{group.title}</h3><p>{group.note}</p><div className="skill-tags">{group.skills.map(skill => <TechLink key={skill} name={skill} />)}</div></motion.div>)}</div>
      </section>

      <section className="education-section section-wrap section-space">
        <div className="resume-panel">
          <div><span className="eyebrow"><span className="eyebrow-dot" /> THE SHORT VERSION</span><h2>Want the details?<br /><em>They’re right here.</em></h2><p>View my résumé in a new tab or save a PDF copy for later.</p></div>
          <div className="resume-actions"><a className="button button-dark" href="/Muhammad%20Raza%20CV%202026.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={16} /></a><a className="button button-outline" href="/Muhammad%20Raza%20CV%202026.pdf" download="Muhammad-Raza-CV-2026.pdf">Download PDF <ArrowDownRight size={16} /></a></div>
        </div>
        <div className="education-card"><div className="education-left"><span className="eyebrow"><span className="eyebrow-dot" /> EDUCATION & RECOGNITION</span><h2>Grounded in<br /><em>curiosity.</em></h2><div className="education-degree"><img className="education-logo" src="/Iqra-University-Logo.png" alt="Iqra University logo" /><div><b>Bachelor of Science in Computer Science</b><span>Iqra University · Karachi, Pakistan</span><small>OCT 2022 — SEPT 2026</small></div></div><div className="cgpa"><strong>3.86</strong><span>/ 4.00 CGPA</span></div></div><div className="education-right"><div className="award-row"><Award size={19} /><div><b>Meritorious Certificate</b><span>Perfect 4.0 GPA in the latest semester</span></div></div><div className="award-row"><Award size={19} /><div><b>Merit Scholarship</b><span>Awarded for 5 consecutive semesters</span></div></div><div className="award-row"><Award size={19} /><div><b>HR Overseas Hackathon — 1st Place</b><span>Won the final round with the team</span></div></div><a className="inline-link" href="https://github.com/muhammadraza30" target="_blank" rel="noreferrer">See what I’m building next <ArrowUpRight size={15} /></a></div></div>
      </section>

      <section id="contact" className="contact-section section-wrap section-space">
        <div className="contact-card"><div className="contact-top"><span className="eyebrow"><span className="eyebrow-dot" /> HAVE A GOOD PROBLEM?</span><span className="contact-index">LET’S MAKE SOMETHING USEFUL / 2026</span></div><h2>Have an idea?<br /><em>Let’s build it.</em></h2><p>I'm open to software engineering, backend, AI engineering and data-focused opportunities. If you’re building something interesting, I’d love to hear about it.</p><div className="contact-actions"><a className="button button-light" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={16} /></a><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied email" : email}</button></div><div className="contact-socials"><a href="https://www.linkedin.com/in/muhammad-raza4000ba241/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a><a href="https://github.com/muhammadraza30" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="mailto:muhammadraza3009@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={13} /></a></div><div className="contact-decoration" aria-hidden="true">MR<span>↗</span></div></div>
      </section>
    </main>
    <footer className="site-footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">mr<span>.</span></span><span className="brand-name">Muhammad Raza</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><a href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} MUHAMMAD RAZA</small></footer>
    <Companion />
  </div>;
}

export default App;
