import {
  ArrowDown,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const capabilities = [
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "Design, migration, administration, and optimization across AWS and Microsoft Azure.",
    tags: ["AWS", "Azure", "Cloud migration"],
  },
  {
    icon: ShieldCheck,
    title: "Microsoft 365 & Identity",
    description:
      "Secure and manage modern workplaces through Microsoft 365, Entra ID, and Intune.",
    tags: ["Microsoft 365", "Entra ID", "Intune"],
  },
  {
    icon: Network,
    title: "Infrastructure & Networking",
    description:
      "Build reliable infrastructure across servers, networks, connectivity, and hybrid environments.",
    tags: ["Networking", "Windows Server", "VPN"],
  },
  {
    icon: Code2,
    title: "DevOps & Automation",
    description:
      "Improve delivery and operations through automation, version control, and modern DevOps practices.",
    tags: ["Git", "CI/CD", "Infrastructure as Code"],
  },
  {
    icon: ShieldCheck,
    title: "Security & Operations",
    description:
      "Apply practical security controls, monitoring, access governance, and operational discipline.",
    tags: ["Security baseline", "Monitoring", "Governance"],
  },
  {
    icon: Database,
    title: "Technical Consulting",
    description:
      "Translate business requirements into supportable technical solutions and clear delivery plans.",
    tags: ["Solution design", "Advisory", "Service delivery"],
  },
];

const experience = [
  {
    role: "Founder",
    company: "Fixkar Solutions",
    type: "Business leadership",
    description:
      "Leading a managed IT and technology services business, with a focus on service strategy, client relationships, technical direction, and delivery across cloud, Microsoft 365, infrastructure, and support.",
  },
  {
    role: "Customer Success & Enterprise Consulting",
    company: "Sepia Solutions",
    type: "Enterprise technology",
    description:
      "Supporting enterprise customers through technical consulting, cloud and Microsoft engagements, solution coordination, and customer success activities.",
  },
];

const projects = [
  {
    number: "01",
    title: "Cloud & Microsoft 365 Modernization",
    category: "Cloud transformation",
    description:
      "Planning and delivery support for cloud adoption, Microsoft 365 migrations, identity integration, endpoint management, and secure workplace capabilities.",
    stack: ["Azure", "Microsoft 365", "Entra ID", "Intune"],
  },
  {
    number: "02",
    title: "Endpoint Management & Security",
    category: "Modern workplace",
    description:
      "Developing endpoint management approaches covering device enrollment, compliance, configuration baselines, application protection, and access controls.",
    stack: ["Intune", "Autopilot", "Conditional Access", "Defender"],
  },
  {
    number: "03",
    title: "Cloud Infrastructure & Operations",
    category: "Infrastructure",
    description:
      "Design and operational work across cloud-hosted workloads, networking, availability, monitoring, certificates, and secure application delivery.",
    stack: ["AWS", "Azure", "Networking", "Operations"],
  },
];

const technologies = [
  "Amazon Web Services",
  "Microsoft Azure",
  "Microsoft 365",
  "Microsoft Entra ID",
  "Microsoft Intune",
  "Windows Server",
  "Linux",
  "Networking & VPN",
  "Git & GitHub",
  "CI/CD fundamentals",
  "Terraform fundamentals",
  "Monitoring & operations",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Jazim Faheem home">
          <span className="brand-mark">JF</span>
          <span>JAZIM FAHEEM<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#work">Selected work</a>
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> CLOUD • INFRASTRUCTURE • CONSULTING</div>
          <h1>Building secure, scalable <span>technology</span> for business.</h1>
          <p className="hero-lede">
            I&apos;m Jazim Faheem — a Cloud Solutions Architect and Enterprise IT Consultant helping organizations modernize infrastructure, strengthen operations, and get more from technology.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">Get in touch <ArrowDown size={15} /></a>
          </div>
          <div className="hero-proof">
            <div><strong>8+</strong><span>Years in IT</span></div>
            <div><strong>Cloud</strong><span>AWS & Azure</span></div>
            <div><strong>Enterprise</strong><span>Technology consulting</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Cloud architecture illustration">
          <div className="visual-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="architecture-card">
            <div className="terminal-top"><span /><span /><span /><small>cloud-architecture.ts</small></div>
            <div className="terminal-body">
              <div className="code-line"><i>01</i><span className="code-purple">const</span> <span className="code-blue">strategy</span> = {"{"}</div>
              <div className="code-line indent"><i>02</i><span className="code-key">cloud</span>: <span className="code-green">&quot;AWS + Azure&quot;</span>,</div>
              <div className="code-line indent"><i>03</i><span className="code-key">identity</span>: <span className="code-green">&quot;Zero Trust&quot;</span>,</div>
              <div className="code-line indent"><i>04</i><span className="code-key">operations</span>: <span className="code-green">&quot;Automated&quot;</span>,</div>
              <div className="code-line indent"><i>05</i><span className="code-key">outcome</span>: <span className="code-green">&quot;Business value&quot;</span></div>
              <div className="code-line"><i>06</i>{"}"};</div>
              <div className="terminal-cursor" />
            </div>
          </div>
          <div className="float-chip chip-cloud"><Cloud size={16} /> Cloud native</div>
          <div className="float-chip chip-secure"><ShieldCheck size={16} /> Secure by design</div>
          <div className="visual-caption"><span className="caption-line" /> ARCHITECTURE WITH PURPOSE</div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-section" id="about">
        <div className="section-shell intro-grid">
          <div>
            <p className="section-kicker">01 / ABOUT</p>
            <h2>Technology should solve problems — not create new ones.</h2>
          </div>
          <div className="intro-content">
            <p className="large-copy">
              I work at the intersection of cloud technology, enterprise IT, and business outcomes.
            </p>
            <p>
              My experience spans cloud platforms, Microsoft ecosystems, infrastructure, networking, and service operations. I focus on understanding the real requirement first, then shaping solutions that are secure, practical, and maintainable.
            </p>
            <p>
              Alongside enterprise consulting, I lead Fixkar Solutions, building managed technology services that help organizations access dependable IT capabilities without unnecessary complexity.
            </p>
            <a className="inline-link" href="#experience">More about my experience <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section-shell expertise-section" id="expertise">
        <div className="section-heading">
          <div><p className="section-kicker">02 / WHAT I DO</p><h2>Technical expertise</h2></div>
          <p className="section-aside">From architecture and implementation to operations and advisory.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="capability-card" key={item.title}>
                <div className="capability-top"><span className="card-number">0{index + 1}</span><Icon size={21} strokeWidth={1.7} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-shell">
          <div className="section-heading">
            <div><p className="section-kicker">03 / EXPERIENCE</p><h2>Where I create impact</h2></div>
            <p className="section-aside">Combining hands-on technical work with customer and business perspective.</p>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-index">0{index + 1}</div>
                <div className="timeline-main">
                  <span className="timeline-type">{item.type}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>
                </div>
                <div className="timeline-arrow"><ArrowUpRight size={20} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell work-section" id="work">
        <div className="section-heading">
          <div><p className="section-kicker">04 / SELECTED WORK</p><h2>Solutions in practice</h2></div>
          <p className="section-aside">Representative areas of delivery. Project details are kept generalized where client confidentiality applies.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-icon"><Terminal size={22} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section">
        <div className="section-shell stack-grid">
          <div><p className="section-kicker">05 / TECHNOLOGY</p><h2>Tools I work with</h2><p className="stack-description">A practical toolkit across cloud, modern workplace, infrastructure, and automation.</p></div>
          <div className="technology-list">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-panel">
          <div className="contact-orb" />
          <p className="section-kicker">06 / CONTACT</p>
          <h2>Have a technology challenge to solve?</h2>
          <p>For cloud, infrastructure, Microsoft 365, or consulting opportunities, let&apos;s start a conversation.</p>
          <a className="button button-primary" href="mailto:jazimfaheem1@gmail.com"> <Mail size={17} /> Email me <ArrowUpRight size={17} /></a>
          <div className="contact-foot">
            <span>JAZIM FAHEEM</span>
            <span>Cloud • Infrastructure • Consulting</span>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand" href="#home"><span className="brand-mark">JF</span><span>JAZIM FAHEEM<span className="brand-dot">.</span></span></a>
        <p>© {new Date().getFullYear()} Jazim Faheem. Built with clarity and purpose.</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/jazim-faheem-009238134/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="https://github.com/JazimFaheem" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        </div>
      </footer>
    </main>
  );
}
