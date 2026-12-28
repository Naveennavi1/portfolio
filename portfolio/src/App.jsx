import { useEffect, useState } from 'react';
import DeveloperConsole from './components/DeveloperConsole.jsx';
import About from './components/About.jsx';
import CareerTimeline from './components/CareerTimeline.jsx';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Atom, Braces,
  BriefcaseBusiness, Check, Code2, CodeXml, Database, Download, GraduationCap,
  Layers3, Mail, Menu, MessageSquareText, Network, ShieldCheck,
  Sparkles, Terminal, X,
} from 'lucide-react';

const email = 'naveenrajnavi4@gmail.com';
const github = 'https://github.com/Naveennavi1';
const linkedin = 'https://www.linkedin.com/in/naveen-raj-4a25b8255';

const projects = [
  {
    number: '01', name: 'ESTATEFLOW', title: 'Plantation Management & Wage Tracking',
    description: 'A Django and MySQL platform for coordinating plantation operations, harvest approvals, worker records, and wage payments.',
    features: ['Worker and crop records', 'Harvest approval workflows', 'Wage balances and payment history', 'Manager and supervisor dashboards', 'Demo SMS notification flow'],
    stack: ['Python', 'Django', 'MySQL', 'HTML', 'CSS'], type: 'OPERATIONS PLATFORM', visual: 'estate', icon: Layers3,
    image: '/estateflow-dashboard.png', repoUrl: 'https://github.com/Naveennavi1/estateflow',
  },
  {
    number: '02', name: 'VAULTGUARD', title: 'Zero-Knowledge Password Security Vault',
    description: 'A multi-user password manager designed around an encryption-first architecture and practical security controls.',
    features: ['Fernet encryption with AES-256', 'PBKDF2-HMAC-SHA256 key stretching', 'Password generation and entropy scoring', 'Search, visibility, and clipboard controls', '120-day password rotation audit'],
    stack: ['Python', 'Flask', 'Cryptography', 'AES-256'], type: 'SECURITY · REST API', visual: 'vault', icon: ShieldCheck,
    image: '/vaultguard-dashboard.png', repoUrl: 'https://github.com/Naveennavi1/vaultguard1',
  },
  {
    number: '03', name: 'INVENTRA', title: 'Intelligent Supermarket Inventory',
    description: 'A FastAPI inventory system for tracking stock movement, monitoring expiry dates, and helping teams make better replenishment decisions.',
    features: ['Product and supplier management', 'Purchases, sales, and stock movement', 'Batch expiry monitoring', 'Low-stock alerts and reorder suggestions', 'Inventory analytics'],
    stack: ['FastAPI', 'SQLAlchemy', 'MySQL', 'Pydantic', 'JWT'], type: 'INVENTORY · ANALYTICS', visual: 'inventra', icon: Database,
    image: '/inventra-dashboard.png', repoUrl: 'https://github.com/Naveennavi1/inventra',
  },
  {
    number: '04', name: 'BEE.IO', title: 'AI Marketing Image Generation',
    description: 'An AI-assisted creative workflow that turns product photos and text prompts into composed advertising concepts.',
    features: ['Product image and prompt input', 'AI generated caption concepts', 'Multi-model generation workflow', 'Advertisement poster composition', 'Image enhancement with Real-ESRGAN'],
    stack: ['Python', 'LLaVA', 'FLUX', 'Real-ESRGAN'], type: 'GENERATIVE AI · CREATIVE TOOLS', visual: 'bee', icon: Sparkles,
    image: '/bee-dashboard.png', repoUrl: github,
  },
];

const skillGroups = [
  { title: 'Languages & frontend', items: [['Python', 'python', '3776AB'], ['JavaScript', 'javascript', 'F7DF1E'], ['SQL', null, '45B8D8'], ['HTML5', 'html5', 'E34F26'], ['CSS3', 'css3', '1572B6'], ['React', 'react', '61DAFB']] },
  { title: 'Backend & APIs', items: [['Django', 'django', '092E20'], ['FastAPI', 'fastapi', '009688'], ['Flask', 'flask', 'FFFFFF'], ['REST APIs', null, '8B9BFF']] },
  { title: 'Databases & dev tools', items: [['MySQL', 'mysql', '4479A1'], ['PostgreSQL', 'postgresql', '4169E1'], ['SQLAlchemy', null, 'D71F00'], ['Git', 'git', 'F05032'], ['GitHub', 'github', 'FFFFFF'], ['Linux', 'linux', 'FCC624']] },
  { title: 'AI & data', items: [['Generative AI', null, 'A78BFA'], ['LLMs', null, '7DD3FC'], ['NLP', null, 'F9A8D4'], ['Computer Vision', null, '86EFAC'], ['Deep Learning', null, 'FDBA74'], ['Pandas', 'pandas', '150458'], ['NumPy', 'numpy', '013243'], ['FLUX', null, 'D8B4FE'], ['LLaVA', null, '67E8F9']] },
];

function TechMark({ slug, color, label }) {
  if (slug) return <img className="tech-mark" src={`https://cdn.simpleicons.org/${slug}/${color}`} alt="" loading="lazy" />;
  const mark = { SQL: '▤', 'REST APIs': '↗', SQLAlchemy: '◈', 'Generative AI': '✦', LLMs: '◎', NLP: '⌘', 'Computer Vision': '◉', 'Deep Learning': '⌁', FLUX: '✳', LLaVA: '◌' }[label] || '•';
  return <span className="tech-mark tech-mark-generic" style={{ '--tech-color': `#${color}` }} aria-hidden="true">{mark}</span>;
}

function ProjectVisual({ project }) {
  const Icon = project.icon;
  return (
    <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
      {project.image ? <img className="project-image" src={project.image} alt="" /> : <><div className="visual-topline"><span>PROJECT / {project.number}</span><span>LIVE SYSTEMS</span></div>
        <div className="visual-grid" />
        <div className="visual-center"><Icon size={48} strokeWidth={1.15} /><span>{project.name}</span></div>
        <div className="visual-node node-one" /><div className="visual-node node-two" />
        <div className="visual-footer"><span>PYTHON</span><span>·</span><span>ENGINEERING</span><span>·</span><span>BUILD 0{project.number}</span></div></>}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-details">
        <div className="project-meta"><span>{project.type}</span><span>MISSION {project.number}</span></div>
        <p className="project-name">{project.name}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="feature-list">{project.features.map(feature => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
        <div className="project-bottom"><div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          <a className="source-link" href={project.repoUrl} target="_blank" rel="noreferrer">Browse source <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [openProject, setOpenProject] = useState(null);
  const [activeNav, setActiveNav] = useState('home');
  const [formMessage, setFormMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const roles = ['Python Developer', 'Backend Developer', 'Software Engineer', 'AI Application Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const navLinks = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Journey', 'journey'], ['Certificates', 'certificates'], ['Contact', 'contact']];

  useEffect(() => {
    const activeRole = roles[roleIndex];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedRole('Python Developer');
      return undefined;
    }
    const delay = !isDeleting && typedRole === activeRole ? 1450 : isDeleting && typedRole === '' ? 320 : isDeleting ? 42 : 78;
    const timer = window.setTimeout(() => {
      if (!isDeleting && typedRole.length < activeRole.length) {
        setTypedRole(activeRole.slice(0, typedRole.length + 1));
      } else if (!isDeleting) {
        setIsDeleting(true);
      } else if (typedRole.length > 0) {
        setTypedRole(activeRole.slice(0, typedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isDeleting, roleIndex, typedRole]);

  useEffect(() => {
    if (!openProject) return undefined;
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpenProject(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [openProject]);

  async function handleContact(event) {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = Object.fromEntries(data.entries());
    setIsSending(true);
    setFormMessage('Sending your message…');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...message, _subject: `Portfolio message: ${message.subject}` }),
      });
      const result = await response.json();
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'The message could not be sent.');
      }
      form.reset();
      setFormMessage('Message sent. Thanks for reaching out — I’ll get back to you soon.');
    } catch (error) {
      const needsActivation = /activat|confirm/i.test(error.message || '');
      setFormMessage(needsActivation
        ? 'One-time setup: open the FormSubmit activation email sent to Naveen, click its confirmation link, then submit your message again. Check Spam if it is missing.'
        : 'Could not send your message right now. Please email me directly using the address on this page.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main>
      <div className="page-glow" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Naveen Raj home"><span className="wordmark-icon">N<span>R</span></span><span className="wordmark-copy">NAVEEN RAJ<small>SOFTWARE ENGINEER</small></span></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          {navLinks.map(([label, id]) => <a className={activeNav === id ? 'nav-active' : ''} aria-current={activeNav === id ? 'location' : undefined} href={`#${id}`} key={id} onClick={() => { setMenuOpen(false); setActiveNav(id); }}>{label}</a>)}
          <a className="nav-contact" href="/Naveen-Raj-Resume.html" download onClick={() => setMenuOpen(false)}>Get Resume <Download size={14} /></a>
        </nav>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> SCENE 01 <span className="eyebrow-divider">—</span> ARRIVAL</div>
          <p className="hero-greeting">HELLO, I’M</p>
          <h1>NAVEEN<br /><span>RAJ<span className="name-period">.</span></span></h1>
          <p className="hero-role" aria-live="off">I’M A <span className="typed-role">{typedRole}</span><span className="typing-cursor" aria-hidden="true" /></p>
          <p className="hero-intro">I build Python-powered applications, scalable backend systems and AI-enabled workflows. I enjoy transforming complex problems into practical software solutions.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View my projects <ArrowDownRight size={16} /></a><a className="button button-secondary" href="/Naveen-Raj-Resume.html" download><Download size={15} /> Download resume</a></div>
          <div className="hero-tech" aria-label="Technology stack"><span>PYTHON</span><b>|</b><span>DJANGO</span><b>|</b><span>FASTAPI</span><b>|</b><span>FLASK</span><b>|</b><span>REACT</span><b>|</b><span>MYSQL</span><b>|</b><span>REST APIS</span></div>
          <div className="hero-socials"><a href={github} target="_blank" rel="noreferrer"><CodeXml size={15} /> GitHub</a><a href={linkedin} target="_blank" rel="noreferrer"><Network size={15} /> LinkedIn</a><a href={`mailto:${email}`}><Mail size={15} /> Email</a></div>
        </div>
        <div className="hero-art" aria-label="Portrait of Naveen Raj">
          <div className="art-halo" /><div className="art-ring ring-a" /><div className="art-ring ring-b" />
          <div className="portrait-placeholder"><img className="portrait-photo" src="/naveen-raj.jpg" alt="Naveen Raj" /></div>
          <div className="art-caption"><Terminal size={14} /> BUILT WITH CURIOSITY & CARE <ArrowUpRight size={13} /></div>
          <div className="art-index">FIG. 01 <span>—</span> THE BUILDER</div>
        </div>
        <div className="hero-watermark" aria-hidden="true">ENGINEERING</div>
        <div className="hero-foot"><span>KERALA, INDIA</span><span className="hero-foot-line" /><span>OPEN TO GOOD PROBLEMS</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
      </section>

      <section className="ticker" aria-label="Technical focus"><div className="ticker-track">{Array.from({ length: 4 }, (_, index) => <div className="ticker-group" key={index} aria-hidden={index > 0}><span>PYTHON</span><b>✳</b><span>BACKEND ENGINEERING</span><b>✳</b><span>REST APIS</span><b>✳</b><span>DATABASES</span><b>✳</b><span>GENERATIVE AI</span></div>)}</div></section>

      <DeveloperConsole />
      <About />

      <section className="section skills-section tech-stack-section page-shell" id="skills">
        <div className="tech-stack-layout"><div className="tech-stack-intro"><span className="tech-kicker">03 / EXPERTISE</span><h2>TECH<br /><em>STACK</em></h2><p>A curated index of languages, frameworks, and AI tools I use to build database-driven applications and practical software.</p></div>
          <div className="tech-stack-groups">{skillGroups.map((group, index) => <section className="tech-group" key={group.title}><h3><span>0{index + 1}</span>{group.title}</h3><div className="tech-items">{group.items.map(([label, slug, color]) => <span className="tech-item" key={label}><TechMark slug={slug} color={color} label={label} />{label}</span>)}</div></section>)}</div>
        </div>
      </section>

      <section className="section projects-section page-shell" id="projects"><div className="section-label"><span>03</span> SELECTED MISSIONS <span className="label-rule" /></div><div className="section-heading project-heading"><h2>Four systems.<br /><em>Built to be useful.</em></h2><div className="project-summary"><span>04</span><p>PROJECTS<br />END TO END</p></div></div>
        <div className="project-showcase" aria-label="Selected projects">
          <div className="project-stage">
            {[-1, 0, 1].map(offset => {
              const index = (activeProject + offset + projects.length) % projects.length;
              const project = projects[index];
              return <button className={`showcase-card ${offset === 0 ? 'showcase-active' : `showcase-offset-${offset}`}`} key={project.number} type="button" onClick={() => { setActiveProject(index); setOpenProject(project); }} aria-label={`View details for: ${project.name}`} aria-current={offset === 0 ? 'true' : undefined}>
                <ProjectVisual project={project} />
                <span className="showcase-caption"><strong>{project.name}</strong><small>{project.stack.slice(0, 4).join(' · ')}</small>{offset === 0 && <span className="showcase-details">View details <ArrowUpRight size={13} /></span>}</span>
              </button>;
            })}
          </div>
          <div className="showcase-controls"><button type="button" onClick={() => setActiveProject((activeProject - 1 + projects.length) % projects.length)} aria-label="Previous project"><ArrowRight className="showcase-prev" size={17} /></button><span>0{activeProject + 1} <i>/</i> 0{projects.length}</span><button type="button" onClick={() => setActiveProject((activeProject + 1) % projects.length)} aria-label="Next project"><ArrowRight size={17} /></button></div>
          <article className="showcase-description" key={projects[activeProject].number}><span>{projects[activeProject].type}</span><h3>{projects[activeProject].title}</h3><p>{projects[activeProject].description}</p><a href={projects[activeProject].repoUrl} target="_blank" rel="noreferrer">Browse source <ArrowUpRight size={15} /></a></article>
        </div>
        {openProject && <div className="project-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setOpenProject(null); }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button className="project-modal-close" type="button" onClick={() => setOpenProject(null)} aria-label="Close project details"><X size={19} /></button><div className="project-modal-visual"><ProjectVisual project={openProject} /></div><div className="project-modal-content"><span className="project-modal-kicker">MISSION {openProject.number} / {openProject.type}</span><h3 id="project-modal-title">{openProject.title}</h3><p>{openProject.description}</p><h4>What it does</h4><ul>{openProject.features.map(feature => <li key={feature}><Check size={14} />{feature}</li>)}</ul><div className="project-modal-bottom"><div className="tag-list">{openProject.stack.map(item => <span key={item}>{item}</span>)}</div><a className="source-link" href={openProject.repoUrl} target="_blank" rel="noreferrer">Browse source <ArrowUpRight size={15} /></a></div></div></section></div>}
        <div className="projects-note"><span className="status-square" /> Project repositories are collected on <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>. Live demos will be added when available.</div>
      </section>

      <section className="section journey-section page-shell" id="journey"><div className="section-label"><span>04</span> LEARNING & EDUCATION <span className="label-rule" /></div><div className="section-heading"><h2>Learn. Build.<br /><em>Keep improving.</em></h2><p>Education and hands-on training behind the work.</p></div><CareerTimeline /></section>

      <section className="section contact-section page-shell" id="contact"><div className="section-label"><span>05</span> START A CONVERSATION <span className="label-rule" /></div><div className="contact-layout"><div className="contact-copy"><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let’s build<br />something <em>useful.</em></h2><p>Have an opportunity, a project, or an interesting engineering challenge? Send me a note.</p><a className="email-link" href={`mailto:${email}`}><Mail size={17} />{email}<ArrowUpRight size={15} /></a><div className="contact-socials"><a href={github} target="_blank" rel="noreferrer"><CodeXml size={16} /> GitHub</a><a href={linkedin} target="_blank" rel="noreferrer"><Network size={16} /> LinkedIn</a><a href="tel:+917025013080"><MessageSquareText size={16} /> +91 70250 13080</a></div></div>
          <form className="contact-form" onSubmit={handleContact}><div className="form-title"><span>01 / DIRECT LINE</span><span>MESSAGE NAVEEN</span></div><label>Your name<input name="name" autoComplete="name" required placeholder="How should I address you?" /></label><div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Subject<input name="subject" required placeholder="What’s this about?" /></label></div><label>Message<textarea name="message" required rows="4" placeholder="A little context goes a long way…" /></label><button className="button button-primary" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'} {isSending ? null : <ArrowUpRight size={15} />}</button><p className="form-note" aria-live="polite">{formMessage || 'Your message will be delivered directly to Naveen.'}</p></form>
        </div></section>

      <footer className="site-footer page-shell"><a className="wordmark" href="#home"><span className="wordmark-icon">N<span>.</span></span><span className="wordmark-copy">NAVEEN RAJ<small>SOFTWARE ENGINEER</small></span></a><span className="footer-note">DESIGNED WITH INTENTION · KERALA, INDIA</span><a className="back-top" href="#home">BACK TO TOP <ArrowUp size={13} /></a></footer>
    </main>
  );
}

export default App;
