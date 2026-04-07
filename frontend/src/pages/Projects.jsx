import { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import SoftwareAnim from '../components/SoftwareAnim';
import './Projects.css';

const useInView = (threshold = 0.1) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const CategoryIcon = ({ category }) => {
  if (category === 'IoT') return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="5" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/>
      <path d="M7 12h10M12 7v10"/>
    </svg>
  );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  );
};

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView();
  const isIoT = project.category === 'IoT';
  return (
    <div
      ref={ref}
      className={`project-card glass-card ${inView ? 'animate-in' : ''}`}
      style={{ animationDelay: `${(index % 3) * 100}ms` }}
    >
      {/* Card Header */}
      <div 
        className={`project-card-header ${isIoT ? 'iot' : 'software'}`} 
        style={project.imageUrl ? { backgroundImage: `url(${project.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      >
        {!project.imageUrl && <div className="project-header-bg" />}
        {!project.imageUrl && (
          <div className="project-header-icon">
            <CategoryIcon category={project.category} />
          </div>
        )}
        {project.featured && <span className="featured-badge" style={project.imageUrl ? { backdropFilter: 'blur(4px)', background: 'rgba(0,0,0,0.5)' } : {}}>⭐ Featured</span>}
      </div>

      {/* Card Body */}
      <div className="project-card-body">
        <div className="project-meta">
          <span className={`badge ${isIoT ? 'badge-cyan' : 'badge-blue'}`}>
            <CategoryIcon category={project.category} />
            {project.category}
          </span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-tech">
          {project.techStack?.map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);
  const tabs = ['All', 'Software', 'IoT'];

  useEffect(() => {
    setLoading(true);
    api.get('/projects')
      .then(res => { setProjects(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = activeTab === 'All' ? projects : projects.filter(p => p.category === activeTab);

  const softwareCount = projects.filter(p => p.category === 'Software').length;
  const iotCount = projects.filter(p => p.category === 'IoT').length;

  return (
    <div className="projects-page" style={{ paddingTop: 'var(--nav-height)' }}>

      {/* Hero Banner */}
      <section className="projects-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="projects-hero-bg">
          {[...Array(6)].map((_, i) => <div key={i} className={`hero-particle p${i+1}`} />)}
        </div>
        <SoftwareAnim top="15%" right="10%" opacity={0.4} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="projects-hero-content">
            <span className="section-label">Our Work</span>
            <h1 className="projects-hero-title">Projects & <span className="gradient-text">Innovations</span></h1>
            <p className="projects-hero-sub">
              Explore our portfolio of cutting-edge software applications and intelligent IoT solutions built for real-world impact.
            </p>
            <div className="projects-counts">
              <div className="count-chip glass-card">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>
                <span><strong>{softwareCount}</strong> Software Projects</span>
              </div>
              <div className="count-chip glass-card">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="12" r="2"/><path d="M7 12h10"/><circle cx="19" cy="12" r="2"/></svg>
                <span><strong>{iotCount}</strong> IoT Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs + Grid */}
      <section className="section projects-content">
        <div className="container">
          {/* Tab Bar */}
          <div className="tab-bar">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              >
                {tab === 'IoT' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="5" cy="12" r="2"/><path d="M7 12h10"/><circle cx="19" cy="12" r="2"/></svg>}
                {tab === 'Software' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/></svg>}
                {tab === 'All' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/></svg>}
                {tab}
                <span className="tab-count">
                  {tab === 'All' ? projects.length : projects.filter(p => p.category === tab).length}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}><div className="spinner"/></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🚀</div>
              <h3>Coming Soon!</h3>
              <p>Projects are being added. Check back soon.</p>
            </div>
          ) : (
            <div className="projects-grid">
              {filtered.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
