import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import KodoxLogo from '../components/KodoxLogo';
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
  const words = ['Websites & Apps.', 'AI Solutions.', 'IoT Systems.', 'Social Media Growth.', 'Smart Businesses.'];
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
            Struggling to get customers online? We help you <strong>build &amp; grow</strong> your business with smart digital solutions.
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
            <p className="section-subtitle">We help you build &amp; grow your business online — from digital marketing to full-stack technology solutions.</p>
          </div>

          <div className="services-grid services-grid-3">
            <ServiceCard delay={0}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 2H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14l4 4V4a2 2 0 0 0-2-2z"/><path d="M8 10h8M8 7h5"/></svg>}
              title="Social Media Marketing"
              desc="Strategic content creation, community management, and brand storytelling across all major platforms to build your audience and drive real engagement."
            />
            <ServiceCard delay={150}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>}
              title="Ads &amp; Campaign Optimization"
              desc="Data-driven ad campaigns on Google, Meta, and more — targeting the right audience at the right time to maximize ROI and grow your business."
            />
            <ServiceCard delay={300}
              icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 10l2 2 4-4"/></svg>}
              title="Websites, Apps, AI &amp; IoT"
              desc="Custom websites, mobile apps, AI-powered tools, and IoT systems — full-stack digital solutions to transform your business from the ground up."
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
                  <div className="about-logo-big">
                    <KodoxLogo size={52} />
                  </div>
                  <span>KODOX TECHNOLOGIES</span>
                  <p>Started with a small dream.</p>
                </div>
              </div>
            </div>
            <div className="about-content">
              <span className="section-label">About Us</span>
              <h2 className="about-title">Behind the <span className="gradient-text">Brand</span></h2>
              <p className="about-text">
                Every brand starts with a vision. Kodox Technologies started with a small dream — built by <strong>6 minds</strong>, now creating smart solutions that help businesses grow online and thrive in the digital world.
              </p>
              <p className="about-text">
                From social media marketing to websites, apps, AI tools, and IoT systems — we deliver complete digital solutions that work reliably, beautifully, and at scale.
              </p>
              <div className="about-tags">
                {['Social Media Marketing', 'Ads & Campaigns', 'Web Development', 'Mobile Apps', 'AI Solutions', 'IoT Systems'].map(tag => (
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
            <StatItem num="6" label="Team Members" />
            <StatItem num="20+" label="Projects Delivered" />
            <StatItem num="15+" label="Happy Clients" />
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
                <li><a href="#">Social Media Marketing</a></li>
                <li><a href="#">Ads & Campaign Optimization</a></li>
                <li><a href="#">Websites, Apps, AI & IoT</a></li>
              </ul>
            </div>
            <div className="footer-links-group">
              <h4 className="footer-heading">Contact</h4>
              <ul className="footer-links">
                <li>📱 <a href="tel:+91 8848421752">8848421752</a></li>
                <li>📧 <a href="mailto:kodoxtech@gmail.com">kodoxtech@gmail.com</a></li>
                <li>📸 <a href="https://www.instagram.com/kodoxtech?igsh=MWk0dmo0bzNwMGxp" target="_blank" rel="noreferrer">@kodoxtech</a></li>
              </ul>
            </div>
          </div>
          <div className="glow-divider" style={{ margin: '32px 0 24px' }} />
          <div className="footer-bottom">
            <span className="footer-copy">© 2025 Kodox Technologies. All rights reserved.</span>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <a href="https://www.instagram.com/kodoxtech?igsh=MWk0dmo0bzNwMGxp" target="_blank" rel="noreferrer" style={{ color: 'var(--cyan)', fontSize: '0.85rem', textDecoration: 'none' }}>@kodoxtech</a>
              <span className="footer-copy" style={{ color: 'var(--cyan)', fontSize: '0.8rem' }}>#KodoxTech</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
