import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import './DeveloperConsole.css';

const initialOutput = `Welcome to Naveen's Developer Console.\n\nName: Naveen Raj\nRole: Software Engineer | Python Developer\n\nMission:\nBuilding practical software solutions through Python development, backend engineering and AI-powered technologies.\n\nType 'help' to explore available commands.`;

const skillOutput = `PROGRAMMING\nPython · SQL · C\n\nBACKEND\nDjango · FastAPI · Flask · REST APIs\n\nFRONTEND\nHTML5 · CSS3 · React.js · CustomTkinter\n\nDATABASES\nMySQL · PostgreSQL\n\nAI & MACHINE LEARNING\nGenerative AI · LLMs · NLP · Computer Vision · Deep Learning\n\nTOOLS\nGit · GitHub · Linux · FFmpeg · Tkinter\n\nSECURITY\nAES-256 · PBKDF2 · Cryptography`;

const projectOutput = `01  ESTATEFLOW\nPlantation operations, harvest approvals, worker records and wage payments.\nStack: Python · Django · MySQL\n\n02  VAULTGUARD\nMulti-user password vault with AES-256 encryption and PBKDF2 key stretching.\nStack: Python · Flask · Cryptography\n\n03  INVENTRA\nInventory tracking, expiry monitoring, alerts and reorder suggestions.\nStack: FastAPI · SQLAlchemy · MySQL · JWT\n\n04  BEE.IO\nAI-assisted marketing image generation and poster composition.\nStack: Python · LLaVA · FLUX · Real-ESRGAN`;

const commands = {
  help: `Available commands:\n  help       Show this command list\n  whoami     View professional identity\n  about      Read about my background\n  skills     Browse technical skills\n  projects   Explore featured projects\n  experience View training experience\n  education  View education\n  certs      View certification\n  contact    Get contact and profile links\n  resume     Download my resume\n  clear      Clear terminal output`,
  whoami: `Naveen Raj\nSoftware Engineer | Python Developer\nKerala, India\n\nI build Python-powered applications, scalable backend systems and AI-enabled workflows.`,
  about: `I'm a Computer Science graduate interested in Python development, backend engineering and AI-powered applications.\n\nI build practical software including web applications, REST APIs, database-driven systems and AI-enabled workflows. My work and training cover Django, FastAPI, Flask, SQL databases, authentication, API integration and software security.\n\nI'm continuing to grow my engineering skills and looking forward to contributing to real-world software projects.`,
  skills: skillOutput,
  projects: projectOutput,
  experience: `PYTHON FULL STACK DEVELOPER TRAINEE\nHACA Tech School · July 2026–Present\n\nTraining includes Python and OOP, MySQL and SQLAlchemy ORM, Django, Django REST Framework, FastAPI, REST APIs, authentication, CRUD operations, NumPy, Pandas, Matplotlib, Git and GitHub.`,
  education: `B.Tech · Computer Science and Engineering\nCollege of Engineering Attingal\nAPJ Abdul Kalam Technological University · 2022–2026\n\nHigher Secondary Education · Science\nSNHSS Poothadi, Wayanad · 2020–2022\nKerala State Higher Secondary Board`,
  certs: `SECURE ACCESS WITH AZURE ACTIVE DIRECTORY\nMicrosoft via Coursera · 2025\n\nAuthentication and authorization · Multi-Factor Authentication · Single Sign-On · Role-Based Access Control · Identity security fundamentals`,
  contact: `Email     naveenrajnavi4@gmail.com\nLinkedIn  linkedin.com/in/naveen-raj-4a25b8255\nGitHub    github.com/Naveennavi1\nLocation  Kerala, India\nPhone     +91 70250 13080`,
  resume: 'Resume file is ready. Use the download link below to save it.',
};

const quickCommands = ['whoami', 'about', 'projects', 'skills', 'certs', 'contact', 'clear'];

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function DeveloperConsole() {
  const [currentTime, setCurrentTime] = useState(() => formatTime(new Date()));
  const [bootOutput, setBootOutput] = useState('');
  const [entries, setEntries] = useState([]);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const commandInput = useRef(null);
  const outputArea = useRef(null);
  const bootTimer = useRef(null);
  const bootCancelled = useRef(false);

  useEffect(() => {
    const clock = window.setInterval(() => setCurrentTime(formatTime(new Date())), 1000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBootOutput(initialOutput);
      return undefined;
    }
    let index = 0;
    const typeNext = () => {
      if (bootCancelled.current) return;
      index = Math.min(index + 3, initialOutput.length);
      setBootOutput(initialOutput.slice(0, index));
      if (index < initialOutput.length) bootTimer.current = window.setTimeout(typeNext, 13);
    };
    bootTimer.current = window.setTimeout(typeNext, 320);
    return () => window.clearTimeout(bootTimer.current);
  }, []);

  useEffect(() => {
    if (outputArea.current) outputArea.current.scrollTop = outputArea.current.scrollHeight;
  }, [entries]);

  function runCommand(rawCommand) {
    const cleaned = rawCommand.trim();
    if (!cleaned) return;
    const normalized = cleaned.toLowerCase();
    setCommand('');
    setHistoryIndex(-1);
    if (normalized === 'clear') {
      bootCancelled.current = true;
      window.clearTimeout(bootTimer.current);
      setBootOutput('');
      setEntries([]);
      commandInput.current?.focus();
      return;
    }
    const response = Object.prototype.hasOwnProperty.call(commands, normalized)
      ? commands[normalized]
      : "Command not found. Type 'help' to see available commands.";
    setHistory(previous => [...previous, cleaned]);
    setEntries(previous => [...previous, { command: cleaned, response, download: normalized === 'resume' }]);
    commandInput.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setCommand(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < 0) return;
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setCommand('');
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setCommand(history[nextIndex]);
      }
    }
  }

  return (
    <section className="developer-console page-shell" aria-labelledby="console-title">
      <div className="console-statusbar">
        <span className="console-status"><i /> SYSTEM ONLINE</span>
        <span className="console-clock">{currentTime}</span>
        <span className="console-status"><i /> DEVELOPER MODE</span>
        <span className="console-status console-operational"><i /> PORTFOLIO STATUS: OPERATIONAL</span>
      </div>
      <div className="console-intro">
        <div><div className="section-label"><span>00</span> LIVE PORTFOLIO INTERFACE <span className="label-rule" /></div><h2 id="console-title">INTERACTIVE DEVELOPER CONSOLE</h2></div>
        <p>Explore my skills, projects, experience and technical background through an interactive terminal.</p>
      </div>
      <div className="terminal-window">
        <div className="terminal-titlebar"><div className="terminal-lights"><i /><i /><i /></div><span><Terminal size={13} /> naveen@portfolio: ~</span><span className="terminal-mode">INTERACTIVE SESSION</span></div>
        <div className="terminal-output" ref={outputArea} role="log" aria-label="Terminal output" aria-live="polite">
          {bootOutput && <pre className="terminal-boot">{bootOutput}{bootOutput.length < initialOutput.length && <span className="terminal-cursor" aria-hidden="true">▋</span>}</pre>}
          {entries.map((entry, index) => <div className="terminal-entry" key={`${index}-${entry.command}`}>
            <div className="terminal-command-line"><span>naveen@portfolio:~$</span> {entry.command}</div>
            <pre>{entry.response}</pre>
            {entry.download && <a className="terminal-download" href="/Naveen-Raj-Resume.html" download>Download Naveen’s resume <ArrowUpRight size={13} /></a>}
          </div>)}
        </div>
        <form className="terminal-input-row" onSubmit={event => { event.preventDefault(); runCommand(command); }}>
          <label htmlFor="terminal-command">naveen@portfolio:~$</label>
          <input id="terminal-command" ref={commandInput} value={command} onChange={event => setCommand(event.target.value)} onKeyDown={handleKeyDown} autoComplete="off" autoCapitalize="none" spellCheck="false" aria-label="Enter a portfolio command" placeholder="type a command, e.g. help" />
          <button type="submit" aria-label="Run command"><ArrowUpRight size={16} /></button>
        </form>
        <div className="terminal-quick"><span>QUICK COMMANDS</span>{quickCommands.map(item => <button type="button" key={item} onClick={() => runCommand(item)}>{item}</button>)}</div>
      </div>
    </section>
  );
}
