import { useState } from 'react'

type Project = {
  name: string
  type: string
  description: string
  href: string
  action: string
  mark: string
  image?: string
  source?: string
}

const github = 'https://github.com/bhuvanbhuvi043/'
const resume = './assets/Bhuvaneshwaran_R_Resume.pdf'

const projects: Project[] = [
  {
    name: 'Card Sabha', type: 'Web game · Android in closed testing', mark: 'C', image: 'card-sabha.webp',
    description: 'I brought Pairs, Mangatha and 123 Sequence to the same table. Play solo, pass one device around, or share a room code with friends.',
    href: 'https://card-sabha.card-sabha.workers.dev/', action: 'Play on the web',
  },
  {
    name: 'Box Chain Arena', type: 'Android · Published on Google Play', mark: 'B',
    description: 'A 100-stage strategy game with an AI opponent. I used Firebase for private multiplayer rooms, player profiles and match statistics.',
    href: 'https://play.google.com/store/apps/details?id=com.bhuvidigitalworks.boxchainarena', action: 'View on Google Play',
    source: github + 'Box-Chain-Arena',
  },
  {
    name: 'ParkThara', type: 'TypeScript · Early access', mark: 'P',
    description: 'A marketplace for parking spaces and EV chargers. The server calculates prices and checks availability in Cloudflare D1 so two drivers cannot reserve the same slot.',
    href: 'https://parkthara.sheerriver2.chatgpt.site/', action: 'Explore early access', source: github + 'parkthara',
  },
  {
    name: 'SwiftDispatch', type: 'React & Node.js · Campaign demo', mark: 'S',
    description: 'Import up to 20,000 contacts from one Excel sheet, spot duplicates and preview personalised messages. The desktop app adds opt-out checks and scheduled sending through the WhatsApp Business Cloud API.',
    href: 'https://bhuvanbhuvi043.github.io/SwiftDispatch/', action: 'Open the demo', source: github + 'SwiftDispatch/',
  },
]

const moreWork = [
  { name: 'Word Serpent', detail: 'Steer a snake to collect letters and spell words across 50 stages. Play in a browser with touch or keyboard controls. The Android version is in closed testing.', links: [['Play on the web', 'https://bhuvanbhuvi043.github.io/serpentplaygroung/'], ['Source', github + 'serpentplaygroung']] },
  { name: 'Itihasa Prep', detail: 'A TNPSC and UPSC history study tool. I turned 1,031 exam records into 404 flashcards and indexed 534 historical figures by exam frequency. Gemini provides Tamil and Hindi translations.', links: [['Open the study tool', 'https://itihasa-prep-tnpsc-upsc-history-study-studio.ai.studio/'], ['Source', github + 'itihasa-prep']] },
  { name: 'VisionMate & AI Writing Tool', detail: 'I built a multithreaded Tkinter app that collects business listings with Selenium and exports them to Excel. A separate Streamlit editor uses T5 to paraphrase text.', links: [['Desktop app source', github + 'VisionMate'], ['Writing tool source', github + 'AI-Text-To-Human-Text-Converter']] },
  { name: 'Aniya', detail: 'A voice and text interface prototype. Preset replies demonstrate conversations in Tamil, Tanglish and English.', links: [['Open the prototype', 'https://aniya-voice-assistant.sheerriver2.chatgpt.site/']] },
]

const experiments = [
  ['Zetiify', 'Founder and investor networking prototype', github + 'zetiify-poc'],
  ['World Tourism Map', 'Interactive destination explorer', github + 'world-tourism-map-explorer'],
  ['Lunch Time', 'Food delivery app concept', github + 'lunch-time-app'],
]

const services = [
  { no: '01', title: 'Websites that earn trust', text: 'WordPress sites and React applications, from tour booking enquiries to dashboards for managing customer data.', tags: 'React · TypeScript · WordPress' },
  { no: '02', title: 'SEO built into the foundations', text: 'Search-ready page structure, useful content, on-page improvements and a practical plan for becoming easier to find.', tags: 'Technical SEO · Content · Local search' },
  { no: '03', title: 'AI and automation that save time', text: 'Python scripts and CRM workflows for the repetitive parts of publishing, spreadsheet processing and lead follow-up.', tags: 'AI workflows · Python · Data tools' },
  { no: '04', title: 'Creative work with a clear purpose', text: 'Campaign visuals, short-form video concepts and content designed to look consistent and make the next step obvious.', tags: 'Social creative · Video · Copywriting' },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const year = new Date().getFullYear()
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <nav className="nav wrap" aria-label="Main navigation">
          <a href="#home" className="brand" aria-label="Bhuvi Digital Works home">
            <img src="./assets/bhuvi-mark.png" alt="" />
            <span>Bhuvi<span className="brand-light">Digital Works</span></span>
          </a>
          <button className="menu-button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span><span className="menu-lines" aria-hidden="true"><i /><i /></span>
          </button>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="nav-links">
            <a href="#services" onClick={closeMenu}>What I do</a>
            <a href="#work" onClick={closeMenu}>Selected work</a>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" className="nav-contact" onClick={closeMenu}>Let’s talk <Arrow diagonal /></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero section wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Independent digital studio · Chennai, India</p>
            <h1>Web apps, games<br />and <em>automation.</em></h1>
            <p className="hero-intro">I’m Bhuvaneshwaran R, a full stack developer and automation engineer in Chennai. I built the FindHolidays travel website and published Box Chain Arena on Google Play.</p>
            <div className="hero-ctas">
              <a className="button button-dark" href="#contact">Start a conversation <Arrow diagonal /></a>
              <a className="text-link" href="#work">Explore the work <Arrow /></a>
            </div>
            <a className="resume-entry" href={resume} download>Download my résumé (PDF)</a>
          </div>
          <div className="hero-art" aria-label="A look into the Bhuvi Digital Works studio">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-label art-label-top"><span>BDW / 01</span><span>Digital, connected.</span></div>
            <img className="hero-artwork" src="./assets/studio-hero.webp" alt="Glass forms and light arranged into a connected digital studio artwork" width="1440" height="960" fetchPriority="high" decoding="async" />
            <div className="art-stamp"><span>THOUGHTFUL<br />BY DESIGN</span><b>✳</b></div>
            <div className="art-label art-label-bottom"><span>WEB</span><span>SEARCH</span><span>SYSTEMS</span><span>STORY</span></div>
          </div>
          <div className="hero-bottom"><span>01 — 04</span><span>Scroll to discover</span><a href="#services" aria-label="Scroll to services">↓</a></div>
        </section>

        <section className="intro-band">
          <div className="wrap case-teaser">
            <p>Featured case study</p>
            <h2>How I built the FindHolidays travel website and automated itinerary preparation.</h2>
            <a className="text-link" href="#findholidays">Read the case study</a>
          </div>
        </section>

        <section className="section services-section wrap" id="services">
          <div className="section-heading"><div><p className="eyebrow">Services</p><h2>What I can <em>build.</em></h2></div><p className="section-summary">I build websites, improve local search visibility and connect the tools that keep customer enquiries moving.</p></div>
          <div className="services-list">{services.map((service) => <article className="service-row" key={service.no}><span className="service-no">{service.no}</span><div><h3>{service.title}</h3><p>{service.text}</p><div className="service-tags">{service.tags.split(' · ').map((tag) => <span key={tag}>{tag}</span>)}</div></div><span className="service-plus" aria-hidden="true">↗</span></article>)}</div>
        </section>

        <section className="work-section" id="work">
          <div className="wrap section work-inner">
            <div className="section-heading">
              <div><p className="eyebrow">Selected work</p><h2>Games and <em>web apps.</em></h2></div>
              <p className="section-summary">Explore a released Android game, play cards with friends, or try the booking and messaging tools I built.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  {project.image && <img className="project-art" src={`./assets/${project.image}`} alt="" loading="lazy" decoding="async" width="900" height="600" />}
                  <span className="project-card-top">{project.type}</span>
                  <span className="project-mark" aria-hidden="true">{project.mark}</span>
                  <div className="project-card-copy">
                    <h3>{project.name}</h3><p>{project.description}</p>
                    <div className="project-actions">
                      <a href={project.href} target="_blank" rel="noreferrer" className="project-visit">{project.action}</a>
                      {project.source && <a href={project.source} aria-label={`${project.name} source on GitHub`} target="_blank" rel="noreferrer">Source</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <h3 className="subheading">Study tools, games and prototypes</h3>
            <div className="work-list">{moreWork.map((item) => (
              <article key={item.name}>
                <h4>{item.name}</h4><p>{item.detail}</p>
                <div className="project-actions">{item.links.map(([label, url]) => (
                  <a href={url} key={url} aria-label={`${item.name}: ${label}`} target="_blank" rel="noreferrer">{label}</a>
                ))}</div>
              </article>
            ))}</div>
            <details className="experiments">
              <summary>Earlier experiments</summary>
              <ul>{experiments.map(([name, detail, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}</a> · {detail}</li>
              ))}</ul>
            </details>
            <div className="work-foot"><span>More experiments and source code</span><a href="https://github.com/bhuvanbhuvi043" target="_blank" rel="noreferrer">Explore GitHub <Arrow diagonal /></a></div>
          </div>
        </section>

        <section className="proof-section" id="findholidays">
          <div className="wrap proof-inner">
            <div className="proof-heading">
              <div><p className="eyebrow">Case study · Travel publishing</p><h2>Building <em>FindHolidays.</em></h2></div>
              <p>As the sole developer and content creator, I launched the company’s first website using WordPress, Elementor and WP Travel Engine. I built tour listings, itinerary templates and enquiry forms, then connected enquiries to CRM follow-ups.</p>
            </div>
            <div className="proof-cards">
              <a href="https://findholidays.in/trip/" target="_blank" rel="noreferrer">
                <strong>Itinerary preparation</strong><span>My workflow drafts daily schedules and publishes them to WordPress. I estimate it cut manual preparation by 90%.</span><i>Explore the tour pages</i>
              </a>
              <a href="https://findholidays.in/blog/" target="_blank" rel="noreferrer">
                <strong>Travel search and publishing</strong><span>I created 200+ website pages and 1,000 blog posts, optimised destination pages for Chennai searches and tracked indexing in Google Search Console.</span><i>Read the travel guides</i>
              </a>
              <a href="https://www.youtube.com/@FindHolidaysIndia" target="_blank" rel="noreferrer">
                <strong>16,000 creative assets</strong><span>I created 1,000 horizontal videos, 5,000 shorts and 10,000 posters for the brand’s Instagram, Facebook and YouTube channels.</span><i>Watch FindHolidays India</i>
              </a>
            </div>
          </div>
        </section>

        <section className="products-section section wrap" id="products">
          <div className="products-title"><p className="eyebrow">Live products</p><h2>Try them <em>yourself.</em></h2><p>Convert a set of images for your website or start a card game in your browser.</p></div>
          <div className="product-list">
            <a className="product-row" href="https://bhuvi-pixel-lab.sheerriver2.chatgpt.site/" target="_blank" rel="noreferrer">
              <span className="product-icon" aria-hidden="true">P</span>
              <span className="product-copy"><span className="product-category">Browser tool</span><strong>Bhuvi Pixel Lab</strong><small>WebP converter</small></span>
              <span className="product-desc">At 80% quality, three sample images used 85.7% less space in total while keeping their original pixel dimensions.</span>
              <span className="product-arrow"><Arrow diagonal /></span>
            </a>
            <a className="product-row webpify" href="https://webpify-image-converter.sheerriver2.chatgpt.site/" target="_blank" rel="noreferrer"><span className="product-icon">W<span>↗</span></span><span className="product-copy"><span className="product-category">IMAGE TOOL · LIVE</span><strong>Webpify</strong><small>Image Converter</small></span><span className="product-desc">Convert images for the modern web. A simple utility to make image workflows lighter.</span><span className="product-arrow"><Arrow diagonal /></span></a>
            <a className="product-row cardsabha" href="https://card-sabha.card-sabha.workers.dev/" target="_blank" rel="noreferrer"><span className="product-icon">C<span>↗</span></span><span className="product-copy"><span className="product-category">CARD GAME · LIVE</span><strong>Card Sabha</strong><small>Play together, anywhere</small></span><span className="product-desc">A social card-playing experience bringing people together around a familiar table.</span><span className="product-arrow"><Arrow diagonal /></span></a>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="wrap about-inner section"><div className="portrait-wrap"><img src="./assets/Bhuvaneshwaran R.jpeg" alt="Bhuvaneshwaran R, founder of Bhuvi Digital Works" loading="lazy" /><span className="portrait-caption">THE PERSON BEHIND THE WORK</span></div><div className="about-copy">
              <p className="eyebrow">About the developer</p>
              <h2>Hi, I’m <em>Bhuvaneshwaran.</em></h2>
              <p>I'm a Full Stack Developer &amp; Automation Engineer with 3+ years of experience. At FindHolidays I work as Web Developer &amp; SEO Analyst. I also build games, including Box Chain Arena, my published Android strategy game.</p>
              <dl className="career">
                <dt>February 2025 – present</dt><dd><strong>Web Developer &amp; SEO Analyst · FindHolidays</strong><br />WordPress development, Chennai-focused SEO, itinerary automation and CRM lead follow-up.</dd>
                <dt>March 2023 – December 2024</dt><dd><strong>AI Developer &amp; Full Stack Automation Engineer · Digiblitz-Sonicorn &amp; MenschForce</strong><br />React Native screens and REST integrations, WordPress plugins, SharePoint workflows and CRM automation.</dd>
                <dt>June – December 2023</dt><dd><strong>Programmer Analyst Intern · MenschForce Society</strong><br />WordPress maintenance, CRM records and deployment support.</dd>
              </dl>
              <p><strong>Education</strong><br />B.Sc. in Computer Science, University of Madras (2019). Full Stack Development and AWS training at Besant Technologies (2022–2023), followed by Back End Development and APIs at freeCodeCamp (2025).</p>
              <div className="about-facts"><span>Chennai, Tamil Nadu</span><span>Tamil &amp; English</span></div>
              <div className="about-actions">
                <a className="button button-dark" href={resume} download>Download résumé (PDF)</a>
                <a className="text-link" href="https://www.linkedin.com/in/bhuvaneshwaran-r04031999/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="text-link" href="https://menschforce.org/" target="_blank" rel="noreferrer">MenschForce</a>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section wrap section" id="contact"><div className="contact-panel"><div className="contact-orb" /><p className="eyebrow">Have a good one in mind?</p><h2>Let’s make<br />something <em>work.</em></h2><p className="contact-intro">Tell me what you’re building, what’s getting in the way, or what you’d like to make better. We’ll take it from there.</p><a className="button button-lime" href="mailto:bhuvanbhuvi043@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20project">Tell me about your project <Arrow diagonal /></a><div className="contact-direct"><a href="mailto:bhuvanbhuvi043@gmail.com">bhuvanbhuvi043@gmail.com</a><a href="tel:+917448488925">+91 74484 88925</a></div></div></section>
      </main>

      <footer className="footer"><div className="wrap footer-top"><a href="#home" className="brand"><img src="./assets/bhuvi-mark.png" alt="" /><span>Bhuvi<span className="brand-light">Digital Works</span></span></a><p>Digital craft for a world<br />that keeps moving.</p><div className="footer-social"><a href="https://github.com/bhuvanbhuvi043" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="https://www.linkedin.com/in/bhuvaneshwaran-r04031999/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href="https://wa.me/917448488925" target="_blank" rel="noreferrer">WhatsApp <Arrow diagonal /></a></div></div><div className="wrap footer-bottom"><span>© {year} Bhuvi Digital Works · Chennai, India</span><a href="#home">Back to top ↑</a><span>Built with care by Bhuvaneshwaran R</span></div></footer>
    </>
  )
}

export default App
