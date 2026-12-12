import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Database, Workflow, BarChart3, MapPin } from 'lucide-react';
import './styles.css';

const skills = [
  { group: 'Analytics & BI', items: ['Power BI', 'Tableau', 'Metabase', 'Looker Studio', 'Advanced Excel', 'Google Sheets', 'GA4'] },
  { group: 'Data Analysis & Programming', items: ['SQL', 'Python', 'PL/SQL', 'Pandas', 'NumPy', 'Plotly'] },
  { group: 'Data Platforms & Engineering', items: ['dbt', 'Apache Airflow', 'DLT', 'Amazon Redshift', 'PostgreSQL', 'MySQL', 'BigQuery'] },
  { group: 'Core Competencies', items: ['KPI Reporting', 'Data Validation', 'Data Reconciliation', 'Statistical Analysis', 'Data Modelling', 'Stakeholder Management', 'Root Cause Analysis', 'A/B Testing'] },
];

const certifications = [
  {
    title: 'Build Visualizations and Dashboards',
    issuer: 'Tableau · Credly',
    type: 'Skill Badge',
    href: 'https://www.credly.com/badges/be4d69bc-f383-47dc-a83e-77168b5bc435/linked_in_profile',
    image: 'https://images.credly.com/images/9e38eff5-2348-4f2e-b226-fa0150731390/linkedin_thumb_build-visualizations-2048.png',
    imageAlt: 'Tableau Build Visualizations and Dashboards badge',
  },
  {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google · Coursera',
    type: 'Course Certificate',
    href: 'https://www.coursera.org/account/accomplishments/verify/PWLDA7XVG6NJ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
    image: 'https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~PWLDA7XVG6NJ/CERTIFICATE_LANDING_PAGE~PWLDA7XVG6NJ.jpeg',
    imageAlt: 'Coursera certificate for Foundations: Data, Data, Everywhere',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'IBM · Cognitive Class',
    type: 'Course Certificate',
    href: 'https://courses.cognitiveclass.ai/certificates/a54730312f244254892102cab141bd32',
    image: 'https://sn-portals-cognitiveclass.s3.us-south.cloud-object-storage.appdomain.cloud/lly5s0ougucrljt9x1yy9wlhx5jo',
    imageAlt: 'Cognitive Class credential issuer logo',
  },
  {
    title: 'Gemini in Gmail',
    issuer: 'Google Cloud · Google Skills',
    type: 'Skill Badge',
    href: 'https://www.skills.google/paths/249/course_templates/896/badge',
    image: 'https://cdn.qwiklabs.com/assets/learning_plans/activity_thumbnail_course-151d92b9399572d2384c85c70f8596f22b2c18c2.png',
    imageAlt: 'Google Skills course badge artwork for Gemini in Gmail',
  },
  {
    title: 'Gemini in Google Meet',
    issuer: 'Google Cloud · Google Skills',
    type: 'Skill Badge',
    href: 'https://www.skills.google/paths/249/course_templates/943/badge',
    image: 'https://cdn.qwiklabs.com/assets/learning_plans/activity_thumbnail_course-151d92b9399572d2384c85c70f8596f22b2c18c2.png',
    imageAlt: 'Google Skills course badge artwork for Gemini in Google Meet',
  },
  {
    title: 'Gemini in Google Workspace: Foundations of Your AI Workflow',
    issuer: 'Google Cloud · Google Skills',
    type: 'Skill Badge',
    href: 'https://www.skills.google/paths/249/course_templates/888/badge',
    image: 'https://cdn.qwiklabs.com/assets/learning_plans/activity_thumbnail_course-151d92b9399572d2384c85c70f8596f22b2c18c2.png',
    imageAlt: 'Google Skills course badge artwork for Gemini in Google Workspace',
  },
];

const projects = [
  {
    number: '01', type: 'BUSINESS CASE STUDY', title: 'Understanding E-commerce Trends',
    description: 'Analysed more than 100,000 e-commerce transactions to understand sales trends, customer behaviour and operational performance.',
    tags: ['BigQuery', 'SQL', 'Excel', 'Business Analysis'],
    outcome: 'Identified year-over-year business growth exceeding 200% through sales analysis.',
    href: 'https://github.com/Varun-A-Menon-98/Target-Business-Case-Study', linkLabel: 'View case study', icon: BarChart3
  },
  {
    number: '02', type: 'DATA ANALYSIS PROJECT', title: 'YouTube Data Science Content Analysis',
    description: 'Built an automated YouTube Data API workflow to collect and analyse engagement metrics across creators, processing 3,000+ videos.',
    tags: ['Python', 'YouTube API', 'Power BI', 'Data Cleaning'],
    outcome: 'Created Power BI views of audience engagement, content performance and channel growth.',
    href: 'https://github.com/Varun-A-Menon-98/Youtube_Data_Analysis', linkLabel: 'View project', icon: BarChart3
  },
  {
    number: '03', type: 'ANALYTICS ENGINEERING', title: 'Modern Analytics & Reporting Layer',
    description: 'Built reporting foundations with dbt models in Amazon Redshift for chat, lead, revenue and conversion datasets.',
    tags: ['dbt', 'Redshift', 'SQL', 'Power BI'],
    outcome: 'Maintained 70+ dbt models and reporting dashboards serving 450+ clients.',
    href: 'mailto:varunmenon116@gmail.com?subject=Analytics%20engineering%20work', linkLabel: 'Discuss the work', icon: Database
  },
  {
    number: '04', type: 'DATA PIPELINE', title: 'PostgreSQL → Redshift with DLT',
    description: 'Replaced Fivetran with DLT for PostgreSQL-to-Redshift ingestion, reducing recurring integration costs.',
    tags: ['Python', 'DLT', 'PostgreSQL', 'Amazon Redshift'],
    outcome: 'Reduced integration costs by approximately $400 per month.',
    href: 'mailto:varunmenon116@gmail.com?subject=DLT%20pipeline%20details', linkLabel: 'Discuss the pipeline', icon: Workflow
  },
];

const experience = [
  {
    period: 'JAN 2025 — NOV 2026', role: 'Analytics Engineer', company: 'Commversion', location: 'Mumbai, India', current: false,
    bullets: [
      'Partnered with 10+ Operations and Client Success stakeholders to define KPIs and reporting requirements; maintained up to five Power BI and Metabase dashboards covering 450+ clients.',
      'Developed and maintained 70+ dbt models in Amazon Redshift for chat, lead, revenue and conversion datasets, creating consistent foundations for reporting.',
      'Analysed First Response Time, customer intent and conversion patterns using statistical analysis, A/B testing and regression to identify performance drivers.',
      'Coordinated a legacy-to-new-system migration and automated Python discrepancy checks across 100,000+ records, contributing to a two-month reduction in the launch timeline.',
      'Improved Python/SQL data-quality checks and dbt/Airflow workflows, reducing processing time by 60% and saving approximately 240 hours annually; expanded automation with API integrations, asynchronous processing, retries and failure notifications.',
      'Replaced Fivetran with DLT for PostgreSQL-to-Redshift ingestion, saving approximately $400 in monthly integration costs.',
      'Compared AI-agent and human responses using Sentence Transformers and cosine similarity, identifying knowledge-base gaps and contributing to a 6% increase in conversion.',
      'Integrated warehouse datasets with real-time GA4 data in a Plotly Dash operations dashboard, saving the Operations team approximately three hours daily.'
    ]
  },
  {
    period: 'AUG 2023 — JUN 2024', role: 'Data Analyst', company: 'Freelance', location: 'Remote', current: false,
    bullets: [
      'Delivered end-to-end analytics using Excel, SQL, Python and Streamlit for zone-level retail data from a shopping mall chain processing 21,000+ transactions daily.',
      'Built a pet-store POS and inventory system with a Streamlit dashboard for profit margins, quantity sold and top-selling products, later translated into a React dashboard.',
      'Applied RFM analysis to identify high-value customer groups and improve retention strategies.',
      'Used market basket analysis to uncover product associations and inform cross-selling recommendations and promotions.',
      'Analysed sales, category performance, customer behaviour and profitability; promotional initiatives were followed by a 6% profit improvement compared with February 2024.',
      'Designed interactive dashboards that transformed transaction data into executive-ready reports for strategic decisions.'
    ]
  },
  {
    period: 'MAR 2021 — MAY 2023', role: 'System Engineer', company: 'Tata Consultancy Services', location: 'Chennai, India', current: false,
    bullets: [
      'Developed operational MIS reports, sales performance dashboards and business reports using Google Sheets and SQL, improving reporting accuracy and stakeholder visibility.',
      'Analysed sales, order and operational data to identify inconsistencies, investigate exceptions and support process improvements.',
      'Reconciled data across reporting systems to ensure accuracy and support operational decisions.',
      'Presented analytical findings and performance insights to business stakeholders, supporting informed decisions and issue resolution.',
      'Supported enterprise banking analytics for Lloyds Bank, Halifax and MBNA by writing PL/SQL queries.',
      'Supported migration from legacy applications to Spring Boot microservices, contributing to a 20% improvement in system efficiency.'
    ]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const sections = ['home','about','experience','projects','skills','education','certifications','contact'];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">VM</span><span>VARUN MENON<span className="brand-sub">DATA & ANALYTICS</span></span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {['Home','About','Experience','Projects','Skills','Education','Certifications','Contact'].map(item => <a key={item} className={active===item?'nav-link active':'nav-link'} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-resume" href="/Varun-A-Menon-Resume.pdf" target="_blank" rel="noreferrer">Resume <Download size={14}/></a>
      </nav>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> OPEN TO DATA & ANALYTICS OPPORTUNITIES</div>
          <h1>Making data<br/><span className="gradient-text">work smarter.</span></h1>
          <p className="hero-lede">I’m Varun Menon — a Data Analyst and Analytics Engineer who turns complex data into reliable reporting, meaningful metrics and decisions people can act on.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="#contact">Let’s connect <ArrowDownRight size={17}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> Bangalore, India</span><span className="meta-divider"/><span>3+ years in analytics</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract data architecture illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="core-card"><div className="core-top"><span className="tiny-dot"/><span className="tiny-dot"/><span className="tiny-dot"/><span className="core-label">DATA SYSTEM / 01</span></div><div className="core-icon"><Database size={34}/></div><div className="core-title">From raw data<br/>to clear direction.</div><div className="core-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="core-foot"><span>PIPELINE STATUS</span><span className="live-label">● OPTIMISED</span></div></div>
          <div className="float-chip chip-sql"><span className="chip-icon">⌘</span> SQL <b>↗</b></div><div className="float-chip chip-python"><span className="chip-icon">Py</span> Python <b>↗</b></div><div className="float-chip chip-bi"><BarChart3 size={15}/> BI & INSIGHTS</div>
          <div className="art-caption">ENGINEERING × ANALYTICS × IMPACT</div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-line"/> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="section section-wrap">
        <div className="section-kicker">01 / ABOUT</div><div className="section-heading"><h2>Curious about the<br/><span className="muted-heading">why behind the numbers.</span></h2><p className="section-intro">I work across the analytics lifecycle — from understanding a business question to shaping the data model, validating the numbers and delivering the final insight.</p></div>
        <div className="about-grid">
          <div className="about-note"><span className="quote-mark">“</span><p>Good analytics is more than a dashboard. It is a trusted data foundation, a clear definition of success and an answer that helps someone make a better decision.</p><span className="note-signature">— MY APPROACH</span></div>
          <div className="about-points"><div className="about-point"><span className="point-index">01</span><div><h3>Build dependable data foundations</h3><p>Transformations, ingestion workflows, data quality and models that teams can trust.</p></div></div><div className="about-point"><span className="point-index">02</span><div><h3>Make metrics meaningful</h3><p>Translate stakeholder questions into clear KPIs, analysis and reporting experiences.</p></div></div><div className="about-point"><span className="point-index">03</span><div><h3>Connect analysis to outcomes</h3><p>Investigate performance, uncover drivers and communicate findings with context.</p></div></div></div>
        </div>
        <div className="stat-strip"><div><strong>70<span>+</span></strong><small>dbt models maintained</small></div><div><strong>450<span>+</span></strong><small>clients covered by dashboards</small></div><div><strong>3<span>h/day</span></strong><small>operations time saved</small></div><div><strong>60<span>%</span></strong><small>faster data processing</small></div></div>
      </section>

      <section id="experience" className="section section-wrap">
        <div className="section-kicker">02 / EXPERIENCE</div><div className="section-heading"><h2>Where I’ve<br/><span className="muted-heading">made an impact.</span></h2><p className="section-intro">A mix of analytics engineering, business intelligence, operational analysis and technology delivery.</p></div>
        <div className="timeline">{experience.map((job,i)=><article className="timeline-item" key={job.company}><div className="timeline-marker"><span>{String(i+1).padStart(2,'0')}</span></div><div className="timeline-content"><div className="job-top"><div><div className="job-period">{job.period}</div><h3>{job.role}</h3><div className="job-company">{job.company} <span>·</span> {job.location}</div></div><span className="job-type">{i===0?'FULL-TIME':i===1?'CONTRACT / PROJECTS':'FULL-TIME'}</span></div><ul>{job.bullets.map((b,j)=><li key={j}>{b}</li>)}</ul></div></article>)}</div>
      </section>

      <section id="projects" className="section section-wrap">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading"><h2>Work that turns<br/><span className="muted-heading">questions into clarity.</span></h2><p className="section-intro">A selection of public projects and representative work from my analytics engineering experience.</p></div>
        <div className="project-grid">{projects.map(p=>{const Icon=p.icon;return <article className="project-card" key={p.number}><div className="project-top"><span className="project-number">/{p.number}</span><span className="project-type">{p.type}</span><span className="project-icon"><Icon size={20}/></span></div><h3>{p.title}</h3><p className="project-description">{p.description}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-outcome"><span>OUTCOME</span><p>{p.outcome}</p></div><a className="project-link" href={p.href} target={p.href.startsWith('http')?'_blank':undefined} rel="noreferrer">{p.linkLabel} <ArrowUpRight size={16}/></a></article>})}</div>
        <p className="project-disclaimer">Selected metrics are based on work and project summaries in my resume. Some professional work is not publicly shareable; I can walk through the approach and architecture in a conversation.</p>
      </section>

      <section id="skills" className="section section-wrap">
        <div className="section-kicker">04 / TOOLKIT</div><div className="section-heading"><h2>The tools behind<br/><span className="muted-heading">the thinking.</span></h2><p className="section-intro">A practical toolkit spanning data analysis, transformation, orchestration and business intelligence.</p></div>
        <div className="skills-grid">{skills.map((s,i)=><div className="skill-card" key={s.group}><div className="skill-card-head"><span>0{i+1}</span><h3>{s.group}</h3></div><div className="skill-list">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section id="education" className="section section-wrap">
        <div className="section-kicker">05 / EDUCATION</div><div className="section-heading"><h2>Learning that<br/><span className="muted-heading">supports the work.</span></h2><p className="section-intro">An engineering foundation complemented by focused training in data science and machine learning.</p></div>
        <div className="skills-grid"><article className="skill-card"><div className="skill-card-head"><h3>MES College of Engineering, Kuttippuram</h3></div><p className="project-description">Bachelor of Engineering, Electronics &amp; Communication Engineering · 2020</p></article><article className="skill-card"><div className="skill-card-head"><h3>Scaler</h3></div><p className="project-description">Specialization in Data Science &amp; Machine Learning · 2025</p></article></div>
      </section>

      <section id="certifications" className="section section-wrap">
        <div className="section-kicker">06 / CERTIFICATIONS</div><div className="section-heading"><h2>Credentials that<br/><span className="muted-heading">back up the skills.</span></h2><p className="section-intro">Explore my verified credentials and course badges from Tableau, Google, Coursera and IBM.</p></div>
        <div className="certification-grid">{certifications.map(cert => <a className="certification-card" href={cert.href} key={cert.href} target="_blank" rel="noreferrer">
          <div className="certification-art"><img src={cert.image} alt={cert.imageAlt} loading="lazy"/></div>
          <div className="certification-copy"><div className="certification-meta"><span>{cert.issuer}</span><small>{cert.type}</small></div><h3>{cert.title}</h3><span className="certification-link">View credential <ArrowUpRight size={15}/></span></div>
        </a>)}</div>
      </section>

      <section id="contact" className="contact-section section-wrap"><div className="contact-panel"><div className="section-kicker">07 / CONTACT</div><div className="contact-layout"><div><h2>Have a data challenge?<br/><span className="gradient-text">Let’s talk.</span></h2><p>I’m interested in opportunities across data analytics, analytics engineering and business intelligence. If you’re building something meaningful with data, I’d like to hear about it.</p><a className="button button-primary" href="mailto:varunmenon116@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-links"><a href="mailto:varunmenon116@gmail.com"><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL</small>varunmenon116@gmail.com</span><ArrowUpRight size={16}/></a><a href="https://linkedin.com/in/varun-a-menon" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={18}/></span><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={16}/></a><a href="https://github.com/Varun-A-Menon-98" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={18}/></span><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={16}/></a></div></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">VM</span><span>VARUN MENON<span className="brand-sub">DATA & ANALYTICS</span></span></a><span>Designed with intent. Built with data.</span><span>© {new Date().getFullYear()} VARUN A. MENON</span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
