'use client';

import React from 'react';
import Image from 'next/image';

export default function Home() {
  return (
    <main>
      {/* Header */}
      <header className="header container">
        <div className="header-logo">
          <Image src="/img1.jpg" alt="THANACUR" width={150} height={100} style={{objectFit: 'contain', mixBlendMode: 'multiply'}} />
        </div>
        <nav className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#work" className="nav-link">Work</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-content">
          <h1 className="hero-title">
            Veerakorn Pholmai 
            <span>AI Marketer & Brand Creator</span>
          </h1>
          <p className="hero-desc">
            Leveraging artificial intelligence to craft elegant brand identities and drive marketing decisions through data analysis. Creator of THANACUR, a luxurious herbal skincare line.
          </p>
          <a href="#work" className="btn-primary">
            Explore My Work
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
        <div className="hero-visual">
          <Image 
            src="/img4.jpg" 
            alt="THANACUR Natural Beauty" 
            fill
            className="hero-image"
          />
        </div>
      </section>

      {/* Standalone Logo Showcase Section */}
      <section className="logo-showcase">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="hero-tag" style={{ marginBottom: '2rem' }}>The Brand Identity</span>
          <div className="logo-presentation">
            <Image 
              src="/img1.jpg" 
              alt="THANACUR Main Logo" 
              width={800}
              height={533}
              className="featured-logo"
            />
          </div>
          <p className="logo-desc">
            A minimalist luxury line-art logo designed with AI. Elegant gold lines representing a beautiful woman's profile with a flower, emphasizing natural ingredients and premium skincare.
          </p>
        </div>
      </section>

      {/* Featured Project Section */}
      <section id="work" className="portfolio container">
        <div className="section-header">
          <span className="hero-tag">Featured Project</span>
          <h2 className="section-title">THANACUR Brand Creation</h2>
        </div>

        <div className="portfolio-grid">
          {/* Main Showcase Image */}
          <div className="portfolio-image-wrapper main-showcase">
            <Image 
              src="/img2.jpg" 
              alt="THANACUR Herbal Soap Box and Product"
              fill
              className="portfolio-image"
            />
          </div>

          {/* Project Details */}
          <div className="portfolio-content">
            <span className="portfolio-badge">Skincare Brand</span>
            <h3 className="portfolio-title">THANACUR</h3>
            <div className="portfolio-description">
              <p>
                <strong>The Concept:</strong> I established the <strong>THANACUR</strong> brand starting from scratch. Recognizing the benefits of Turmeric and Thanaka for the skin, I designed a luxurious herbal soap product specifically aimed at women who appreciate premium, natural skincare.
              </p>
              <p>
                <strong>The Process:</strong> Working completely independently, I utilized AI tools to design a clean, minimalist luxury logo featuring a woman's profile. This aesthetic was carefully chosen to reflect elegance and nature. I also conceptualized the box packaging to match this upscale direction.
              </p>
              <p>
                <strong>The Result:</strong> The physical product is now manufactured and I am successfully driving sales through TikTok Shop by applying my skills as an AI Marketer to analyze data and execute campaigns.
              </p>
            </div>
            
            <ul className="feature-list">
              <li>Self-created brand identity & logo design via AI</li>
              <li>Product and packaging design (Box & Soap Mold)</li>
              <li>Formulated with organic Turmeric & Thanaka</li>
              <li>Successfully launched and commercialized on TikTok Shop</li>
            </ul>
          </div>
        </div>

        {/* Gallery */}
        <div className="gallery-masonry">
          <div className="masonry-item">
            <Image 
              src="/img5.jpg" 
              alt="THANACUR Natural Soap and Ingredients"
              fill
              className="masonry-image"
            />
          </div>
          <div className="masonry-item">
            <Image 
              src="/img1.jpg" 
              alt="THANACUR Logo Design"
              fill
              className="masonry-image"
            />
          </div>
          <div className="masonry-item item-large">
            <Image 
              src="/img3.jpg" 
              alt="THANACUR Box Packaging Setup"
              fill
              className="masonry-image"
            />
          </div>
        </div>
      </section>

      {/* AI Mastery Section */}
      <section className="ai-mastery-section">
        <div className="container">
          <div className="ai-mastery-header">
            <span className="hero-tag" style={{ color: 'var(--color-gold-light)' }}>Next-Gen Tech</span>
            <h2 className="section-title" style={{ color: '#fff' }}>Advanced AI Mastery</h2>
            <p className="ai-mastery-desc">
              Transforming traditional workflows into futuristic, highly-scalable automated systems.
            </p>
          </div>

          <div className="ai-mastery-grid">
            <div className="ai-feature-card">
              <div className="ai-feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
              </div>
              <h3 className="ai-feature-title">AI Image & Trending Videos</h3>
              <p className="ai-feature-desc">Generating hyper-realistic photos and engaging, viral-ready video content tailored for maximum reach on platforms like TikTok.</p>
            </div>

            <div className="ai-feature-card">
              <div className="ai-feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
              </div>
              <h3 className="ai-feature-title">Google Flow Integration</h3>
              <p className="ai-feature-desc">Implementing automated workflows across the Google ecosystem, now empowered with 2026 capabilities to seamlessly generate high-quality images and video assets.</p>
            </div>

            <div className="ai-feature-card">
              <div className="ai-feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
              </div>
              <h3 className="ai-feature-title">Autonomous AI Agents</h3>
              <p className="ai-feature-desc">Deploying intelligent, sophisticated AI agents capable of round-the-clock marketing analysis, decision making, and independent execution.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="about" className="skills-section">
        <div className="container">
          <span className="hero-tag">Core Competencies</span>
          <h2 className="section-title">Professional Arsenal</h2>

          <div className="skills-wrapper">
            <div className="skill-card">
              <div className="skill-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h4 className="skill-title">Brand Design</h4>
              <p className="skill-desc">Expertly utilizing design workflows to conceptualize logos, packaging, and overarching visual brand identities from scratch.</p>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h4 className="skill-title">E-Commerce Execution</h4>
              <p className="skill-desc">End-to-end management from product ideation to operational execution and continuous sales generation on TikTok.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer Section */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">VP.</div>
              <p className="footer-text">Veerakorn Pholmai<br/>AI Marketer & Brand Creator</p>
            </div>
            
            <div className="contact-info">
              <h3 className="contact-title">Let's Connect</h3>
              <a href="mailto:veerakornpholmai@gmail.com" className="contact-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                veerakornpholmai@gmail.com
              </a>
              <a href="tel:0818372262" className="contact-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                0818372262
              </a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="footer-copyright">© {new Date().getFullYear()} Veerakorn Pholmai. Crafted with passion & AI.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
