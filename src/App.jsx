import React, { useState } from 'react';
import './index.css';
import heroBg from './assets/court-bg.jpg';

const services = [
  {
    title: 'Banking & Finance',
    description: 'Strategic, commercially informed advice tailored to sophisticated domestic and cross-border lending, structured debt, and regulatory matters.'
  },
  {
    title: 'Capital Markets',
    description: 'Comprehensive counsel on initial public offerings (IPOs), debt issuances, qualified institutional placements, and SEBI compliance regulations.'
  },
  {
    title: 'Corporate / M&A',
    description: 'Advising on high-value mergers, joint ventures, private equity transactions, and strategic corporate restructurings across sectors.'
  },
  {
    title: 'Dispute Resolution',
    description: 'Representing clients in complex commercial litigation, domestic and international arbitration, and matters before regulatory tribunals.'
  },
  {
    title: 'Projects, Energy & Infrastructure',
    description: 'Navigating public-private partnerships, project financing, environmental clearances, and regulatory approvals for large-scale assets.'
  },
  {
    title: 'Real Estate',
    description: 'Handling title due diligence, real estate financing, joint development agreements, and compliance with local land laws and RERA.'
  },
  {
    title: 'Tax',
    description: 'Strategic counseling and dispute resolution across direct taxation, international tax structures, and transfer pricing or GST mandates.'
  },
  {
    title: 'Technology, Media & Telecommunications',
    description: 'Addressing dynamic legal demands in data privacy, fintech operations, e-commerce, software licensing, and telecom sector regulations.'
  }
];

const insights = [
  {
    title: 'Recent Legal Developments in India',
    text: 'Track important regulatory, transactional, and judicial updates affecting businesses across sectors.',
  },
  {
    title: 'Corporate Advisory Updates',
    text: 'Practical perspectives on M&A, governance, restructuring, and compliance matters.',
  },
  {
    title: 'Disputes and Arbitration Notes',
    text: 'Summaries of key cases, procedural shifts, and strategic dispute-resolution considerations.',
  },
];

const people = [
  {
    name: 'Senior Partner',
    role: 'Corporate, M&A and Strategic Advisory',
  },
  {
    name: 'Partner',
    role: 'Disputes, Arbitration and Litigation',
  },
  {
    name: 'Partner',
    role: 'Banking, Finance and Restructuring',
  },
];

export default function App() {
  // State elements to track form choices
  const [entityType, setEntityType] = useState("");
  const [requestType, setRequestType] = useState("");

  return (
    <div className="site">
      <header className="topbar">
        <div className="container nav">
          <div className="logo">N Associates & Legal Services</div>
          <nav>
            <a href="#about">About</a>
            <a href="#services">Practice Areas</a>
            <a href="#people">People</a>
            <a href="#insights">Insights</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section 
        className="hero" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="overlay" />
        <div className="container heroContent">
          <p className="eyebrow">Established law firm in India</p>
          <h1>Trusted legal counsel for complex business matters</h1>
          <p className="heroText">
            Delivering seamless multi-disciplinary legal solutions, strategic risk mitigation, 
            and robust commercial advocacy to help domestic enterprises and global corporations 
            navigate India's dynamic regulatory ecosystem.
          </p>
          <div className="heroActions">
            <a className="btn primary" href="#services">Explore Practice Areas</a>
            <a className="btn secondary" href="#contact">Get in Touch</a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container twoCol">
          <div>
            <p className="sectionLabel">About the Firm</p>
            <h2>Business-focused legal advice with sector depth</h2>
          </div>
          <div>
            <p>
              Founded on a legacy of professional excellence, our firm delivers comprehensive 
              legal counsel across the full spectrum of corporate, financial, and regulatory 
              matters. We assist multinational corporations, institutional investors, and leading 
              domestic enterprises in navigating India's complex and evolving regulatory landscape.
            </p>
            <p>
              By blending structural legal precision with keen commercial insights, our multi-disciplinary 
              team ensures that business objectives are met with minimal risk exposure. From complex 
              cross-border cross-mergers to technical tax structures and high-stakes dispute resolution, 
              we serve as trusted advisors to businesses shaping the economic landscape.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt" id="services">
        <div className="container">
          <p className="sectionLabel">Practice Areas</p>
          <h2>Core legal services</h2>
          <div className="grid cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="people">
        <div className="container">
          <p className="sectionLabel">Our People</p>
          <h2>Experienced legal professionals</h2>
          <div className="grid peopleGrid">
            {people.map((person) => (
              <article className="personCard" key={person.name + person.role}>
                <div className="avatar">{person.name.charAt(0)}</div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="insights">
        <div className="container">
          <p className="sectionLabel">Insights</p>
          <h2>Latest thinking and updates</h2>
          <div className="grid cards">
            {insights.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="/">Read more</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contactSection" id="contact">
        <div className="container contactBox">
          <div>
            <p className="sectionLabel">Contact</p>
            <h2>Speak with our team</h2>
            
            <div className="contactDetails" style={{ marginTop: '1rem', color: '#475569' }}>
              <p style={{ marginBottom: '1rem', fontWeight: '500' }}>
                49-3-125/1, Kothapeta, Warangal, Telangana 506002
              </p>
              
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                <span>📞</span> 
                <a href="tel:+919553751469" style={{ color: 'inherit', textDecoration: 'none' }}>
                  +91 95537 51469
                </a>
              </p>
              
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>✉️</span> 
                <a href="mailto:rakesh.mudutanapelli@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                  nvk.14569@gmail.com
                </a>
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 'bold', color: '#0077B5', fontSize: '14px' }}>in</span> 
                <a 
                  href="https://www.linkedin.com/in/rakesh-mudutanapelli-9600b9152/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ color: 'inherit', textDecoration: 'none' }}
                  className="linkedinLink"
                >
                  Connect on LinkedIn
                </a>
              </p>
            </div>
          </div>

          <form className="contactForm" onSubmit={(e) => e.preventDefault()}>
            {/* Entity Select Field */}
            <select value={entityType} onChange={(e) => { setEntityType(e.target.value); setRequestType(""); }}>
              <option value="" disabled hidden>Select Entity Type</option>
              <option value="individual">Individual</option>
              <option value="corporate">Company/Corporate/NBFC/Bank</option>
            </select>

            {/* Render conditional contents if "Individual" is chosen */}
            {entityType === "individual" ? (
              <>
                <input type="text" placeholder="Name" required />
                <input type="tel" placeholder="Mobile" required />
                <input type="email" placeholder="Email" required />
                
                <select value={requestType} onChange={(e) => setRequestType(e.target.value)} required>
                  <option value="" disabled hidden>Select Request Type</option>
                  <option value="scrutiny">Property Title Scrutiny</option>
                  <option value="civil">Civil Suite Matter</option>
                  <option value="criminal">Criminal Suite Matter</option>
                  <option value="other">Other</option>
                </select>

                {/* Sub-conditional Request Elements */}
                {requestType === "scrutiny" && (
                  <div className="formGroup">
                    <label>Upload your property documents (Optional)</label>
                    <input type="file" multiple />
                  </div>
                )}

                {requestType === "civil" && (
                  <div className="formGroup">
                    <label>Upload your existing case documents if any (Optional)</label>
                    <input type="file" multiple />
                    <textarea rows="3" placeholder="If you need to file a new case, provide details here..." />
                  </div>
                )}

                {requestType === "criminal" && (
                  <div className="formGroup">
                    <label>Upload your existing criminal suite documents if any (Optional)</label>
                    <input type="file" multiple />
                    <textarea rows="3" placeholder="If you need to file a new case, provide details here..." />
                  </div>
                )}

                {requestType === "other" && (
                  <textarea rows="5" placeholder="How can we help?" required />
                )}
              </>
            ) : (
              /* fallback placeholder state when Entity Type is either not selected or is Company */
              entityType === "corporate" && (
                <textarea rows="5" placeholder="How can we help your business?" required />
              )
            )}

            {/* ================= CORPORATE FLOW ================= */}
  {entityType === "corporate" && (
    <>
      <input type="text" placeholder="Name" required />
      <input type="email" placeholder="Contact Person Email ID" required />

      <select value={requestType} onChange={(e) => setRequestType(e.target.value)} required>
        <option value="" disabled hidden>Required Service Type</option>
        <option value="titles_scrutiny">Titles Scrutiny</option>
        <option value="civil_suite">Civil Suite</option>
        <option value="criminal_suite">Criminal Suite</option>
        <option value="other">Other</option>
      </select>

      {/* <textarea rows="5" placeholder="How can we help?" required /> */}
    </>
  )}

            <button type="submit" className="btn primary">Submit</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footerInner">
          <div>
            <strong>N Associates & Legal Services</strong>
            <p>Corporate law firm website.</p>
          </div>
          <div className="footerLinks">
            <a href="#about">About</a>
            <a href="#services">Practice Areas</a>
            <a href="#people">People</a>
            <a href="#insights">Insights</a>
          </div>
        </div>
      </footer>
    </div>
  );
}