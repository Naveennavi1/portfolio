import './CareerTimeline.css';

export default function CareerTimeline() {
  return (
    <div className="career-layout">
      <div className="career-main-timeline">
        <article className="career-entry">
          <div className="career-marker"><i /></div>
          <div className="career-entry-content">
            <span className="career-date">2022 — 2026</span>
            <h3>B.Tech · Computer Science and Engineering</h3>
            <p>College of Engineering Attingal</p>
            <small>APJ Abdul Kalam Technological University</small>
          </div>
        </article>
        <article className="career-entry">
          <div className="career-marker"><i /></div>
          <div className="career-entry-content">
            <span className="career-date">JULY 2026 — PRESENT</span>
            <h3>Python Full Stack Developer Trainee</h3>
            <p>HACA Tech School</p>
            <ul className="career-highlights">
              <li>Python programming and Object-Oriented Programming</li>
              <li>MySQL, SQLAlchemy ORM and database operations</li>
              <li>Django applications, Django REST Framework and FastAPI</li>
              <li>REST API development, authentication and CRUD workflows</li>
              <li>Data analysis with NumPy and Pandas</li>
              <li>Version control with Git and GitHub</li>
            </ul>
          </div>
        </article>
      </div>
      <aside className="career-supporting">
        <article className="career-support-card" id="certificates">
          <span className="career-date">2025 · COURSERA</span>
          <h3>Secure Access with Azure Active Directory</h3>
          <p>Microsoft</p>
          <div className="career-tags"><span>Authentication</span><span>MFA · SSO</span><span>RBAC</span><span>Identity security</span></div>
        </article>
        <article className="career-support-card">
          <span className="career-date">2020 — 2022</span>
          <h3>Higher Secondary Education · Science</h3>
          <p>SNHSS Poothadi, Wayanad</p>
          <small>Kerala State Higher Secondary Board</small>
        </article>
      </aside>
    </div>
  );
}
