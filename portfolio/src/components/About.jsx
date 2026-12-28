import './About.css';

export default function About() {
  const infoCards = [
    { label: 'PROFILE', title: 'Software Engineer', detail: 'Python Developer' },
    { label: 'EDUCATION', title: 'B.Tech Computer Science', detail: '2022–2026 · APJ Abdul Kalam Technological University' },
    { label: 'SPECIALIZATION', title: 'Python Backend Development', detail: 'REST API Development · AI Integration' },
    { label: 'CURRENT FOCUS', title: 'Django · FastAPI', detail: 'Backend Architecture · AI-powered Applications' },
    { label: 'DEVELOPMENT APPROACH', title: 'Clean Code · Problem Solving', detail: 'Database Design · Continuous Learning', wide: true },
  ];

  return (
    <section className="section page-shell about-section" id="about">
      <div className="section-label"><span>01</span> ABOUT ME <span className="label-rule" /></div>
      <div className="about-layout">
        <div className="about-narrative">
          <h2>Building software<br />that <em>does the work.</em></h2>
          <p className="about-lead">I’m a Computer Science graduate with a strong interest in Python development, backend engineering and AI-powered applications.</p>
          <p>I enjoy building practical software solutions that solve real-world problems. My development experience includes web applications, REST APIs, database-driven systems and AI-enabled workflows.</p>
          <p>I work with Python frameworks including Django, FastAPI and Flask, alongside SQL databases such as MySQL and PostgreSQL. I also explore Generative AI, Large Language Models, Natural Language Processing, Computer Vision and Deep Learning.</p>
          <p>Through hands-on projects and technical training, I’ve developed experience in application development, authentication, database management, API integration and software security.</p>
          <div className="about-goal"><span>CAREER INTERESTS</span><strong>Backend engineering · Application security · AI integration</strong></div>
          <p className="about-goal-copy">I’m continuously improving my technical skills and looking forward to contributing to real-world software engineering projects.</p>
        </div>
        <div className="about-info-grid" aria-label="Professional profile details">
          {infoCards.map((card, index) => <article className={`about-info-card${card.wide ? ' about-info-wide' : ''}`} key={card.label}>
            <div className="about-info-top"><span>{card.label}</span><i>0{index + 1}</i></div>
            <h3>{card.title}</h3><p>{card.detail}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
