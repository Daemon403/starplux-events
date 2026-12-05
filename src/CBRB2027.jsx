import { useState, useEffect, useRef, Fragment } from "react";
import "./cbrb-2027.css";

const REGISTER_URL = "#register"; // Replace with your registration/payment link

const ICONS = {
  structure: "M3 3h7v7H3zM14 3h7v7h-7zM8.5 14h7v7h-7z",
  funding: "M12 2v20M17 6.5C17 4.6 14.8 3.5 12 3.5S7 4.6 7 6.5s2.2 3 5 4 5 1.6 5 4-2.2 4-5 4-5-1.1-5-3",
  finance: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  tech: "M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M7 6h10a1 1 0 011 1v10a1 1 0 01-1 1H7a1 1 0 01-1-1V7a1 1 0 011-1zM10 10h4v4h-4z",
  growth: "M3 17l6-6 4 4 8-8M15 7h6v6",
  mic: "M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3",
  tool: "M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z",
  panel: "M3 5h18v11H8l-5 4zM8 9h8M8 12h5",
  chat: "M21 12a8 8 0 01-11.5 7.2L4 20l1-4.5A8 8 0 1121 12z",
  users: "M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M16 4.1a3.5 3.5 0 010 6.8",
  spark: "M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
};

const Icon = ({ n, size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={ICONS[n]} />
  </svg>
);

const PAINS = [
  "You have customers, but operations aren’t structured enough to handle more demand.",
  "Your business leans heavily on you. When you’re unavailable, things slow down.",
  "You want funding or investors but aren’t sure you’re investment-ready.",
  "You make sales, but tracking expenses, cash flow and real profit is hard.",
  "Your team needs constant supervision because there are no clear systems.",
  "You know technology and AI could help, but haven’t figured out how to use them.",
];

const PILLARS = [
  ["structure", "Business structure and systems", "Build a business that doesn’t depend entirely on the founder: processes, clear responsibilities, team management and delegation."],
  ["funding", "Funding and investment readiness", "Understand financial documentation, business structure and what investors and funding institutions look for."],
  ["finance", "Financial management and control", "Sales are not profit. Manage income, expenses and cash flow, and reduce financial leakages."],
  ["tech", "Technology, AI and automation", "Use software, AI and automation to improve productivity and simplify operations."],
  ["growth", "Strategic business growth", "Approach expansion, improve operational efficiency and strengthen your market position."],
];

const FORMATS = [
  ["mic", "Business masterclasses", "Learn directly from experienced business leaders, industry experts and successful entrepreneurs sharing practical knowledge from their fields."],
  ["tool", "Practical workshops", "Go beyond theory. Hands-on sessions to examine your business, identify gaps and work through practical challenges."],
  ["panel", "Expert panels", "Hear different perspectives on business growth, investment readiness, technology, leadership and the realities of building sustainable businesses."],
  ["chat", "Business consultations", "Discuss your business challenges, receive guidance and gain insights that help you make better decisions."],
  ["users", "Networking and partnerships", "Connect with entrepreneurs, professionals and business leaders. Build relationships that lead to partnerships, referrals and new business."],
  ["spark", "Technology demos", "See how technology solves real business problems, with demonstrations of business tools including Starplux."],
];

const TAKEAWAYS = [
  "Practical business workbooks and templates",
  "A clear view of the systems your business needs",
  "Funding and investment readiness knowledge",
  "Practical ways to manage finances and operations",
  "Insights on technology, AI and automation",
  "Exposure to business management tools",
  "Mentorship and expert guidance",
  "Valuable relationships and partnerships",
  "Actionable ideas you can implement immediately",
];

const AUDIENCE = [
  ["Startup founders", "You have started building. Now you need the right foundations, systems and strategies to grow sustainably."],
  ["SME owners", "You want better systems, stronger financial control, improved team management and the capacity to scale."],
  ["Established business owners", "You want to improve efficiency, strengthen your organisation, embrace technology and prepare for expansion."],
  ["Aspiring entrepreneurs", "You want to avoid common mistakes and build a stronger foundation from the beginning."],
  ["Executives and professionals", "You want to deepen your understanding of operations, leadership, strategy and enterprise development."],
];

const FAQS = [
  ["What is CBRB?", "The Capacity Building Reinvention Bootcamp is a practical business growth and capacity-building programme organised by Smartscale to equip entrepreneurs and business owners with knowledge, tools and strategies for building sustainable businesses."],
  ["When and where is it?", "26 January 2027 at 10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State, Nigeria. Further venue details will be sent to registered participants."],
  ["How much is registration?", "₦5,000 per participant."],
  ["Will there be online participation?", "The primary event is physical. Online participation is being explored for selected sessions and speakers. Details will be announced."],
  ["Who can attend?", "Startup founders, aspiring entrepreneurs, SME owners, established business owners, professionals and executives."],
  ["Will I receive learning materials?", "Yes. Workbooks and templates are part of the planned participant experience."],
  ["Will there be networking?", "Yes. Connect with entrepreneurs, business leaders, professionals and potential partners."],
  ["Will speakers be announced beforehand?", "Yes. Speaker announcements and programme updates will be shared through the official CBRB channels."],
  ["How do I register?", "Select any Register button, complete the registration and follow the payment instructions to secure your place."],
];

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("cbrb-theme", theme);
    } catch {}
  }, [theme]);

  return [
    theme,
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
  ];
}

function Countdown() {
  const target = new Date("2027-01-26T09:00:00+01:00").getTime();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  let d = Math.max(0, target - now);

  const units = [
    ["days", 864e5],
    ["hours", 36e5],
    ["mins", 6e4],
    ["secs", 1e3],
  ].map(([label, ms]) => {
    const n = Math.floor(d / ms);
    d -= n * ms;
    return [label, n];
  });

  return (
    <div className="count" aria-label="Time until the event">
      {units.map(([label, n]) => (
        <div key={label}>
          <b>{String(n).padStart(2, "0")}</b>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

const NAV_LINKS = [
  ["#ready", "Focus areas"],
  ["#experience", "Experience"],
  ["#faq", "FAQ"],
];

function Nav({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  const close = () => setOpen(false);

  // Close the mobile menu on Escape, outside tap, or when the screen grows
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="nav" ref={navRef}>
      <nav className="nav-in" aria-label="Main">
        <a className="logo" href="#top" onClick={close}>
          <img src="/CBRB Logo.png" alt="CBRB 2027" />
        </a>

        {/* Desktop and tablet links */}
        <div className="nav-links">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} className="l" href={href}>{label}</a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="tbtn"
            onClick={toggle}
            title="Toggle theme"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>

          <a className="nav-register" href={REGISTER_URL} onClick={close}>
            Register
          </a>

          {/* Mobile menu button (hidden on desktop) */}
          <button
            type="button"
            className="tbtn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon n={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="mobile-menu" id="mobile-menu">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
              <Icon n="arrow" size={18} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

const d = (s) => ({ "--d": `${s}s` });

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="badge rise" style={d(0)}>
              Capacity Building Reinvention Bootcamp 2027
            </span>

            <h1 className="rise" style={d(0.08)}>
              You’ve built the business. Now build the systems that take it further.
            </h1>

            <p className="lead rise" style={d(0.16)}>
              The Boardroom Masterclass: a practical day on building businesses that scale, attract funding and last.
            </p>

            <div className="cta-row rise" style={d(0.24)}>
              <a className="btn" href={REGISTER_URL}>Register for ₦5,000</a>
              <a className="btn ghost" href="#ready">See what we cover</a>
            </div>
          </div>

          <aside className="ticket rise" style={d(0.3)} aria-label="Event details">
            <div className="t-top">
              <span>CBRB 2027</span>
              <span>Boardroom Masterclass</span>
            </div>

            <div className="t-date">
              <b>26</b>
              <span>January<br />2027</span>
            </div>

            <div className="t-rows">
              <div><span>Venue</span><b>10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State</b></div>
              <div><span>Time</span><b>10 A.M</b></div>
              <div><span>Format</span><b>Physical, with online options</b></div>
              <div><span>Registration</span><b>₦5,000</b></div>
            </div>

            <Countdown />

            <a className="btn" href={REGISTER_URL}>Secure your place</a>
          </aside>
        </div>
      </div>
    </header>
  );
}

/*
 * EXPERIENCE SECTION
 *
 * - Autoplay starts only when the section scrolls into view.
 * - Desktop: the active tab and content panel change automatically.
 * - Mobile: the tab row also scrolls sideways to follow the active tab.
 * - Hovering (mouse) pauses; touch or keyboard interaction pauses for 7 seconds.
 * - Autoplay pauses when the browser tab is hidden.
 * - Works on touch devices: only touching the tab row pauses it, so
 *   scrolling the page past the section never stops the autoplay.
 */

function Experience() {
  const [i, setI] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const rootRef = useRef(null);
  const tablistRef = useRef(null);
  const pauseTimerRef = useRef(null);

  const [icon, title, text] = FORMATS[i];

  // Autoplay only runs when all of these are true
  const running = inView && !tabHidden && !hovering && !userPaused;

  // Pause for 7s after a user interaction
  const pauseAutoplay = () => {
    setUserPaused(true);
    clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setUserPaused(false), 7000);
  };

  const selectExperience = (index) => {
    setI(index);
    pauseAutoplay();
  };

  // 1. Detect when the section is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 2. Advance to the next experience (timer resets whenever i changes)
  useEffect(() => {
    if (!running) return;

    const id = setTimeout(() => {
      setI((current) => (current + 1) % FORMATS.length);
    }, 4500);

    return () => clearTimeout(id);
  }, [running, i]);

  // 3. On mobile, scroll the tab row sideways (not the whole page)
  useEffect(() => {
    const list = tablistRef.current;
    if (!list || !window.matchMedia("(max-width: 900px)").matches) return;

    const tab = list.querySelector(`[data-experience-index="${i}"]`);
    if (!tab) return;

    const listRect = list.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();

    const left =
      list.scrollLeft +
      (tabRect.left - listRect.left) -
      (list.clientWidth - tabRect.width) / 2;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    list.scrollTo({
      left: Math.max(0, left),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [i]);

  // 4. Pause while the browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // 5. Cleanup
  useEffect(() => () => clearTimeout(pauseTimerRef.current), []);

  return (
    <div
      ref={rootRef}
      className="tabs experience-carousel"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
      onKeyDown={pauseAutoplay}
      aria-label="CBRB learning experiences"
    >
      <div
        className="tablist"
        role="tablist"
        aria-label="Ways you will learn"
        ref={tablistRef}
        onPointerDown={(e) => e.pointerType !== "mouse" && pauseAutoplay()}
      >
        {FORMATS.map(([, t], k) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`experience-tab-${k}`}
            data-experience-index={k}
            aria-selected={k === i}
            aria-controls="experience-panel"
            tabIndex={k === i ? 0 : -1}
            className="tab"
            onClick={() => selectExperience(k)}
          >
            {t}
          </button>
        ))}
      </div>

      <div
        className="panel"
        id="experience-panel"
        role="tabpanel"
        aria-labelledby={`experience-tab-${i}`}
        key={i}
      >
        <div className="ic">
          <Icon n={icon} size={28} />
        </div>

        <h3>{title}</h3>
        <p>{text}</p>

        <div className="experience-progress" aria-hidden="true">
          {FORMATS.map((format, index) => (
            <span key={format[1]} className={index === i ? "active" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CBRB2027() {
  const [theme, toggle] = useTheme();

  return (
    <Fragment>
      <Nav theme={theme} toggle={toggle} />

      <Hero />

      <section className="sec">
        <div className="wrap split">
          <div className="sticky">
            <h2>Your business is growing. But is it built to scale?</h2>
            <p className="lead">
              Getting customers is one thing. Serving them consistently, managing operations, protecting profit and growing without everything depending on you is another. Does any of this sound familiar?
            </p>
          </div>

          <div>
            <ul className="pains">
              {PAINS.map((p) => <li key={p}>{p}</li>)}
            </ul>

            <p className="reframe">
              <b>These aren’t signs of failure.</b> They’re signs your business needs a better structure for its next stage. You don’t just need more customers. You need a business that’s ready to handle growth.
            </p>
          </div>
        </div>
      </section>

      <section id="ready" className="sec surface">
        <div className="wrap">
          <div className="head">
            <h2>Is your business ready for its next level?</h2>
            <p className="lead">
              Five areas decide whether a business can move from where it is to something much bigger.
            </p>
          </div>

          <div className="bento">
            {PILLARS.map(([icon, title, text], k) => (
              <article
                key={title}
                className={`bx ${k === 0 ? "big" : k === 1 ? "wide" : ""}`}
              >
                <div className="ic"><Icon n={icon} size={24} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="sec dark">
        <div className="wrap">
          <div className="head">
            <h2>More than talks. A practical business experience.</h2>
            <p className="lead">
              Learn, ask questions, examine real challenges and make connections that matter.
            </p>
          </div>

          <Experience />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <h2>Leave better equipped to build.</h2>
            <p className="lead">
              Not just notes from a conference. Resources, insights and connections you can take back into your business.
            </p>
          </div>

          <ul className="takes">
            {TAKEAWAYS.map((t) => (
              <li key={t}>
                <span className="tick"><Icon n="check" size={15} /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec surface">
        <div className="wrap">
          <div className="head">
            <h2>If you’re serious about building something sustainable, this is for you.</h2>
          </div>

          <ul className="aud">
            {AUDIENCE.map(([t, p]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap spk">
          <div className="box">
            <h2>Meet the people building the future of business.</h2>
            <p>
              Experienced professionals, leaders and entrepreneurs across management, finance, investment, technology, innovation and enterprise development.
            </p>

            <div className="avs" aria-hidden="true">
              <span>?</span><span>?</span><span>?</span><span>?</span>
            </div>

            <p>Speaker announcements are coming soon.</p>
          </div>

          <div className="box">
            <h2>Powered by partnership.</h2>
            <p>
              CBRB is organised by <b>Smartscale</b>, a technology and business development company helping businesses grow through strategy, innovation and technology.
            </p>

            <div className="partner-logos">
              <img src="/smartscale.png" alt="Smartscale" />
              <img src="/starplux.png" alt="Starplux" />
              <img src="/pal-j-press-africa.png" alt="Pal-J Press Africa" />
              <img src="/Ighub.png" alt="IGHub" />
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="sec surface">
        <div className="wrap faq">
          <div className="head">
            <h2>Questions, answered.</h2>
          </div>

          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<Icon n="plus" size={24} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="register" className="sec">
        <div className="wrap">
          <div className="cta">
            <h2>Start building the business you want to become.</h2>
            <p>
              Don’t wait until growth becomes difficult. Don’t wait until a funding opportunity appears. Don’t wait until your business becomes too complex.
            </p>
            <p>
              <b style={{ color: "#fff" }}>
                26 January 2027, 10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State, Nigeria
              </b>
            </p>
            <a className="btn light" href={REGISTER_URL}>
              Register for ₦5,000 <Icon n="arrow" size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <b>CBRB 2027</b> is organised by Smartscale, with Starplux, Pal-J Press Africa and IGHub.
        </div>
      </footer>
    </Fragment>
  );
}