import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import './Home.css';

/* ── Intersection observer hook ── */
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

/* ── Service Card ── */
const ServiceCard = ({ icon, title, desc, delay }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`service-card glass-card ${inView ? 'animate-in' : ''}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="service-icon">{icon}</div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{desc}</p>
    </div>
  );
};

/* ── Stat counter ── */
const StatItem = ({ num, label }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`stat-box glass-card ${inView ? 'animate-in' : ''}`}>
      <span className="stat-number">{num}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
};

const Home = () => {
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const [scrollY, setScrollY] = useState(0);
  const [typedText, setTypedText] = useState('');
  const words = ['Software Houses.', 'IoT Innovations.', 'Smart Solutions.', 'Digital Futures.'];
  const wordIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  const [heroRef, heroInView] = useInView(0.1);
  const [aboutRef, aboutInView] = useInView();
  const [statsRef, statsInView] = useInView();

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* Typewriter effect */
  useEffect(() => {
    const tick = () => {
      const current = words[wordIndex.current];
      if (!deleting.current) {
        setTypedText(current.substring(0, charIndex.current + 1));
        charIndex.current++;
        if (charIndex.current === current.length) {
          deleting.current = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        setTypedText(current.substring(0, charIndex.current - 1));
        charIndex.current--;
        if (charIndex.current === 0) {
          deleting.current = false;
          wordIndex.current = (wordIndex.current + 1) % words.length;
        }
      }
      setTimeout(tick, deleting.current ? 60 : 90);
    };
    const t = setTimeout(tick, 800);
    return () => clearTimeout(t);
  }, []);

  const parallaxStyle = { transform: `translateY(${scrollY * 0.25}px)` };

  return (
    <div className="home-page">

      {/* ══════════ HERO SECTION ══════════ */}
      <section className="hero-section" ref={heroRef}>
        <Hero3D mouseX={mouseX} mouseY={mouseY} />

        {/* Gradient overlay */}
        <div className="hero-overlay" />

        {/* Content */}
        <div className="hero-content" style={parallaxStyle}>
          <div className={`hero-badge ${heroInView ? 'animate-in' : ''}`}>
            <span className="badge badge-cyan">
              <span className="pulse-dot" />
              We Are Live
            </span>
          </div>

          <h1 className={`hero-title ${heroInView ? 'animate-in' : ''}`} style={{ animationDelay: '100ms' }}>
            <span className="hero-company">KODOX</span>
            <span className="hero-tagline">
              We Build <br />
              <span className="typed-text">{typedText}<span className="cursor">|</span></span>
            </span>
          </h1>

          <p className={`hero-subtitle ${heroInView ? 'animate-in' : ''}`} style={{ animationDelay: '200ms' }}>
            Where <strong>software</strong> meets <strong>smart innovation</strong>. 
            Powerful digital solutions & IoT systems that help businesses grow smarter and faster.
          </p>

          <div className={`hero-actions ${heroInView ? 'animate-in' : ''}`} style={{ animationDelay: '300ms' }}>
            <Link to="/projects" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Explore Projects
            </Link>
            <Link to="/enquiry" className="btn btn-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Contact Us
            </Link>
          </div>

          <div className={`hero-scroll-hint ${heroInView ? 'animate-in' : ''}`} style={{ animationDelay: '500ms' }}>
            <div className="scroll-mouse">
              <div className="scroll-wheel" />
            </div>
            <span>Scroll to explore</span>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="hero-bottom-fade" />
      </section>

      {/* ══════════ SERVICES SECTION ══════════ */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-subtitle">From intelligent software solutions to cutting-edge IoT systems — we build technology that makes a difference.</p>
          </div>

          <div className="services-grid">
            <ServiceCard delay={0}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>}
              title="Software Development"
              desc="Custom web & mobile applications, ERP systems, e-commerce platforms, and enterprise solutions built with modern tech stacks."
            />
            <ServiceCard delay={100}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="M15 5l3 3"/><circle cx="5" cy="12" r="2"/><path d="M9 12H5"/></svg>}
              title="IoT Solutions"
              desc="Smart home automation, industrial monitoring, precision agriculture, and custom embedded systems using ESP32, Arduino & Raspberry Pi."
            />
            <ServiceCard delay={200}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>}
              title="Real-time Monitoring"
              desc="Live dashboards, predictive analytics, and data visualization systems for industrial and business intelligence applications."
            />
            <ServiceCard delay={300}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
              title="Cybersecurity"
              desc="Secure architecture design, vulnerability assessment, and robust authentication systems to protect your digital assets."
            />
            <ServiceCard delay={400}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>}
              title="API & Integrations"
              desc="RESTful APIs, third-party integrations, payment gateways, and microservices architecture for scalable digital ecosystems."
            />
            <ServiceCard delay={500}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>}
              title="Cloud & DevOps"
              desc="AWS, GCP, Docker, CI/CD pipelines, and infrastructure automation to keep your applications fast, scalable, and reliable."
            />
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT SECTION ══════════ */}
      <section className="section about-section" ref={aboutRef}>
        <div className="container">
          <div className={`about-grid ${aboutInView ? 'animate-in' : ''}`}>
            <div className="about-visual">
              <div className="about-orb-container">
                <div className="about-orb about-orb-1" />
                <div className="about-orb about-orb-2" />
                <div className="about-orb about-orb-3" />
                <div className="about-center-card glass-card">
                  <div className="about-logo-big">K</div>
                  <span>KODOX TECHNOLOGIES</span>
                  <p>Have an idea? We make it real.</p>
                </div>
              </div>
            </div>
            <div className="about-content">
              <span className="section-label">About Us</span>
              <h2 className="about-title">Building the Future of <span className="gradient-text">Smart Technology</span></h2>
              <p className="about-text">
                Kodox Technologies is a next-generation tech company specializing in powerful digital solutions and IoT systems. We help businesses grow smarter and faster by bridging the gap between physical and digital worlds.
              </p>
              <p className="about-text">
                From intelligent software platforms to connected hardware ecosystems, our team of engineers and designers deliver innovations that work — reliably, beautifully, and at scale.
              </p>
              <div className="about-tags">
                {['Software Dev', 'IoT Systems', 'Cloud Solutions', 'AI Integration', 'Real-time Analytics'].map(tag => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
              <Link to="/projects" className="btn btn-primary" style={{ marginTop: 24, width: 'fit-content' }}>
                View Our Projects →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ STATS SECTION ══════════ */}
      <section className="section stats-section" ref={statsRef}>
        <div className="container">
          <div className={`stats-grid ${statsInView ? 'animate-in' : ''}`}>
            <StatItem num="20+" label="Projects Delivered" />
            <StatItem num="15+" label="Happy Clients" />
            <StatItem num="2" label="Service Domains" />
            <StatItem num="100%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* ══════════ CTA SECTION ══════════ */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <div className="cta-glow" />
            <span className="section-label">Get Started</span>
            <h2 className="cta-title">Ready to Build Something <span className="gradient-text">Amazing?</span></h2>
            <p className="cta-subtitle">
              Have an idea? Let's turn it into a powerful digital experience. <br />
              Contact us today and let's make it real.
            </p>
            <div className="cta-actions">
              <Link to="/enquiry" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.7 19.79 19.79 0 0 1 1.62 5.06 2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.18v1.74z"/></svg>
                Send Enquiry
              </Link>
              <Link to="/projects" className="btn btn-outline">Browse Projects</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="logo-icon"><span>K</span></div>
                <div>
                  <div className="logo-text" style={{ fontSize: '1.1rem', letterSpacing: 2 }}>KODOX</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 600 }}>TECHNOLOGIES</div>
                </div>
              </div>
              <p className="footer-tagline">Have an idea? We make it real.<br />Smart software & IoT solutions that work.</p>
            </div>
            <div className="footer-links-group">
              <h4 className="footer-heading">Navigation</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/enquiry">Contact Us</Link></li>
              </ul>
            </div>
            <div className="footer-links-group">
              <h4 className="footer-heading">Services</h4>
              <ul className="footer-links">
                <li><a href="#">Software Development</a></li>
                <li><a href="#">IoT Solutions</a></li>
                <li><a href="#">Cloud & DevOps</a></li>
                <li><a href="#">Cybersecurity</a></li>
              </ul>
            </div>
            <div className="footer-links-group">
              <h4 className="footer-heading">Contact</h4>
              <ul className="footer-links">
                <li>📍 Smart Tech Hub</li>
                <li>📧 hello@kodox.com</li>
                <li>🌐 kodox.tech</li>
              </ul>
            </div>
          </div>
          <div className="glow-divider" style={{ margin: '32px 0 24px' }} />
          <div className="footer-bottom">
            <span className="footer-copy">© 2025 Kodox Technologies. All rights reserved.</span>
            <span className="footer-copy" style={{ color: 'var(--cyan)', fontSize: '0.8rem' }}>
              #Kodox #TechStartup #IoT #SoftwareDev
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
