
import { useState, useEffect, Fragment } from "react";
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
  [
    "structure",
    "Business structure and systems",
    "Build a business that doesn’t depend entirely on the founder: processes, clear responsibilities, team management and delegation.",
  ],
  [
    "funding",
    "Funding and investment readiness",
    "Understand financial documentation, business structure and what investors and funding institutions look for.",
  ],
  [
    "finance",
    "Financial management and control",
    "Sales are not profit. Manage income, expenses and cash flow, and reduce financial leakages.",
  ],
  [
    "tech",
    "Technology, AI and automation",
    "Use software, AI and automation to improve productivity and simplify operations.",
  ],
  [
    "growth",
    "Strategic business growth",
    "Approach expansion, improve operational efficiency and strengthen your market position.",
  ],
];

const FORMATS = [
  [
    "mic",
    "Business masterclasses",
    "Learn directly from experienced business leaders, industry experts and successful entrepreneurs sharing practical knowledge from their fields.",
  ],
  [
    "tool",
    "Practical workshops",
    "Go beyond theory. Hands-on sessions to examine your business, identify gaps and work through practical challenges.",
  ],
  [
    "panel",
    "Expert panels",
    "Hear different perspectives on business growth, investment readiness, technology, leadership and the realities of building sustainable businesses.",
  ],
  [
    "chat",
    "Business consultations",
    "Discuss your business challenges, receive guidance and gain insights that help you make better decisions.",
  ],
  [
    "users",
    "Networking and partnerships",
    "Connect with entrepreneurs, professionals and business leaders. Build relationships that lead to partnerships, referrals and new business.",
  ],
  [
    "spark",
    "Technology demos",
    "See how technology solves real business problems, with demonstrations of business tools including Starplux.",
  ],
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
  [
    "Startup founders",
    "You have started building. Now you need the right foundations, systems and strategies to grow sustainably.",
  ],
  [
    "SME owners",
    "You want better systems, stronger financial control, improved team management and the capacity to scale.",
  ],
  [
    "Established business owners",
    "You want to improve efficiency, strengthen your organisation, embrace technology and prepare for expansion.",
  ],
  [
    "Aspiring entrepreneurs",
    "You want to avoid common mistakes and build a stronger foundation from the beginning.",
  ],
  [
    "Executives and professionals",
    "You want to deepen your understanding of operations, leadership, strategy and enterprise development.",
  ],
];

const FAQS = [
  [
    "What is CBRB?",
    "The Capacity Building Reinvention Bootcamp is a practical business growth and capacity-building programme organised by Smartscale to equip entrepreneurs and business owners with knowledge, tools and strategies for building sustainable businesses.",
  ],
  [
    "When and where is it?",
    "26 January 2027 in Aba, Abia State, Nigeria. Venue details will be sent to registered participants.",
  ],
  ["How much is registration?", "₦5,000 per participant."],
  [
    "Will there be online participation?",
    "The primary event is physical. Online participation is being explored for selected sessions and speakers. Details will be announced.",
  ],
  [
    "Who can attend?",
    "Startup founders, aspiring entrepreneurs, SME owners, established business owners, professionals and executives.",
  ],
  [
    "Will I receive learning materials?",
    "Yes. Workbooks and templates are part of the planned participant experience.",
  ],
  [
    "Will there be networking?",
    "Yes. Connect with entrepreneurs, business leaders, professionals and potential partners.",
  ],
  [
    "Will speakers be announced beforehand?",
    "Yes. Speaker announcements and programme updates will be shared through the official CBRB channels.",
  ],
  [
    "How do I register?",
    "Select any Register button, complete the registration and follow the payment instructions to secure your place.",
  ],
];

/* =========================================================
   THEME MANAGEMENT
   ========================================================= */

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return (
        localStorage.getItem("cbrb-theme") ||
        document.documentElement.getAttribute("data-theme") ||
        "light"
      );
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("cbrb-theme", theme);
    } catch {
      // Continue without local storage.
    }
  }, [theme]);

  const toggle = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return [theme, toggle];
}

/* =========================================================
   COUNTDOWN
   ========================================================= */

function Countdown() {
  const target = new Date(
    "2027-01-26T09:00:00+01:00"
  ).getTime();

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  let remaining = Math.max(0, target - now);

  const units = [
    ["days", 864e5],
    ["hours", 36e5],
    ["mins", 6e4],
    ["secs", 1e3],
  ].map(([label, ms]) => {
    const value = Math.floor(remaining / ms);
    remaining -= value * ms;

    return [label, value];
  });

  return (
    <div className="count" aria-label="Time until the event">
      {units.map(([label, value]) => (
        <div key={label}>
          <b>{String(value).padStart(2, "0")}</b>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   NAVIGATION
   ========================================================= */

function Nav({ theme, toggle }) {
  return (
    <div className="nav">
      <nav className="nav-in" aria-label="Main navigation">

        {/* Brand */}
        <a
          className="logo"
          href="#top"
          aria-label="CBRB 2027 Home"
        >
          <img
            src="/CBRB Logo.png"
            alt="CBRB 2027"
          />
        </a>

        {/* Navigation links */}
        <div className="nav-links">
          <a className="l" href="#ready">
            Focus areas
          </a>

          <a className="l" href="#experience">
            Experience
          </a>

          <a className="l" href="#faq">
            FAQ
          </a>
        </div>

        {/* Navigation actions */}
        <div className="nav-actions">
          <button
            className="tbtn"
            type="button"
            onClick={toggle}
            title="Toggle theme"
            aria-label={`Switch to ${
              theme === "dark" ? "light" : "dark"
            } theme`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>

          <a
            className="btn sm nav-register"
            href={REGISTER_URL}
          >
            Register
          </a>
        </div>

      </nav>
    </div>
  );
}

/* =========================================================
   ANIMATION HELPER
   ========================================================= */

const d = (seconds) => ({
  "--d": `${seconds}s`,
});

/* =========================================================
   HERO SECTION
   ========================================================= */

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">

          <div>
            <span
              className="badge rise"
              style={d(0)}
            >
              Capacity Building Reinvention Bootcamp 2027
            </span>

            <h1
              className="rise"
              style={d(0.08)}
            >
              You’ve built the business. Now build the systems
              that take it further.
            </h1>

            <p
              className="lead rise"
              style={d(0.16)}
            >
              The Boardroom Masterclass: a practical day on
              building businesses that scale, attract funding
              and last.
            </p>

            <div
              className="cta-row rise"
              style={d(0.24)}
            >
              <a className="btn" href={REGISTER_URL}>
                Register for ₦5,000
              </a>

              <a className="btn ghost" href="#ready">
                See what we cover
              </a>
            </div>
          </div>

          <aside
            className="ticket rise"
            style={d(0.3)}
            aria-label="Event details"
          >
            <div className="t-top">
              <span>CBRB 2027</span>
              <span>Boardroom Masterclass</span>
            </div>

            <div className="t-date">
              <b>26</b>
              <span>
                January
                <br />
                2027
              </span>
            </div>

            <div className="t-rows">
              <div>
                <span>Venue</span>
                <b>
                  10 Calabar Street, Off Aba-Owerri Road,
                  Aba, Abia State
                </b>
              </div>

              <div>
                <span>Time</span>
                <b>10 A.M</b>
              </div>

              <div>
                <span>Format</span>
                <b>Physical, with online options</b>
              </div>

              <div>
                <span>Registration</span>
                <b>₦5,000</b>
              </div>
            </div>

            <Countdown />

            <a className="btn" href={REGISTER_URL}>
              Secure your place
            </a>
          </aside>

        </div>
      </div>
    </header>
  );
}

/* =========================================================
   EXPERIENCE TABS
   ========================================================= */

function Experience() {
  const [i, setI] = useState(0);

  const [icon, title, text] = FORMATS[i];

  return (
    <div className="tabs">

      <div
        className="tablist"
        role="tablist"
        aria-label="Ways you will learn"
      >
        {FORMATS.map(([, label], index) => (
          <button
            key={label}
            type="button"
            role="tab"
            className="tab"
            aria-selected={index === i}
            onClick={() => setI(index)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className="panel"
        role="tabpanel"
        key={i}
      >
        <div className="ic">
          <Icon n={icon} size={28} />
        </div>

        <h3>{title}</h3>

        <p>{text}</p>
      </div>

    </div>
  );
}

/* =========================================================
   MAIN PAGE
   ========================================================= */

export default function CBRB2027() {
  const [theme, toggle] = useTheme();

  return (
    <Fragment>

      <Nav
        theme={theme}
        toggle={toggle}
      />

      <Hero />

      {/* BUSINESS CHALLENGES */}

      <section className="sec">
        <div className="wrap split">

          <div className="sticky">
            <h2>
              Your business is growing. But is it built to scale?
            </h2>

            <p className="lead">
              Getting customers is one thing. Serving them
              consistently, managing operations, protecting
              profit and growing without everything depending
              on you is another. Does any of this sound familiar?
            </p>
          </div>

          <div>
            <ul className="pains">
              {PAINS.map((pain) => (
                <li key={pain}>{pain}</li>
              ))}
            </ul>

            <p className="reframe">
              <b>These aren’t signs of failure.</b> They’re signs
              your business needs a better structure for its
              next stage. You don’t just need more customers.
              You need a business that’s ready to handle growth.
            </p>
          </div>

        </div>
      </section>

      {/* FOCUS AREAS */}

      <section
        id="ready"
        className="sec surface"
      >
        <div className="wrap">

          <div className="head">
            <h2>
              Is your business ready for its next level?
            </h2>

            <p className="lead">
              Five areas decide whether a business can move
              from where it is to something much bigger.
            </p>
          </div>

          <div className="bento">
            {PILLARS.map(([icon, title, text], index) => (
              <article
                key={title}
                className={`bx ${
                  index === 0
                    ? "big"
                    : index === 1
                    ? "wide"
                    : ""
                }`}
              >
                <div className="ic">
                  <Icon n={icon} size={24} />
                </div>

                <h3>{title}</h3>

                <p>{text}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* EXPERIENCE */}

      <section
        id="experience"
        className="sec dark"
      >
        <div className="wrap">

          <div className="head">
            <h2>
              More than talks. A practical business experience.
            </h2>

            <p className="lead">
              Learn, ask questions, examine real challenges
              and make connections that matter.
            </p>
          </div>

          <Experience />

        </div>
      </section>

      {/* TAKEAWAYS */}

      <section className="sec">
        <div className="wrap">

          <div className="head">
            <h2>Leave better equipped to build.</h2>

            <p className="lead">
              Not just notes from a conference. Resources,
              insights and connections you can take back
              into your business.
            </p>
          </div>

          <ul className="takes">
            {TAKEAWAYS.map((takeaway) => (
              <li key={takeaway}>
                <span className="tick">
                  <Icon n="check" size={15} />
                </span>

                {takeaway}
              </li>
            ))}
          </ul>

        </div>
      </section>

      {/* AUDIENCE */}

      <section className="sec surface">
        <div className="wrap">

          <div className="head">
            <h2>
              If you’re serious about building something
              sustainable, this is for you.
            </h2>
          </div>

          <ul className="aud">
            {AUDIENCE.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>

        </div>
      </section>

      {/* SPEAKERS AND PARTNERS */}

      <section className="sec">
        <div className="wrap spk">

          <div className="box">
            <h2>
              Meet the people building the future of business.
            </h2>

            <p>
              Experienced professionals, leaders and
              entrepreneurs across management, finance,
              investment, technology, innovation and
              enterprise development.
            </p>

            <div
              className="avs"
              aria-hidden="true"
            >
              <span>?</span>
              <span>?</span>
              <span>?</span>
              <span>?</span>
            </div>

            <p>Speaker announcements are coming soon.</p>
          </div>

          <div className="box">
            <h2>Powered by partnership.</h2>

            <p>
              CBRB is organised by <b>Smartscale</b>, a
              technology and business development company
              helping businesses grow through strategy,
              innovation and technology.
            </p>

            <div className="partner-logos">
              <img
                src="/smartscale.png"
                alt="Smartscale"
              />

              <img
                src="/starplux.png"
                alt="Starplux"
              />

              <img
                src="/pal-j-press-africa.png"
                alt="Pal-J Press Africa"
              />

              <img
                src="/Ighub.png"
                alt="IGHub"
              />
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}

      <section
        id="faq"
        className="sec surface"
      >
        <div className="wrap faq">

          <div className="head">
            <h2>Questions, answered.</h2>
          </div>

          {FAQS.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Icon n="plus" size={24} />
              </summary>

              <p>{answer}</p>
            </details>
          ))}

        </div>
      </section>

      {/* REGISTRATION CTA */}

      <section
        id="register"
        className="sec"
      >
        <div className="wrap">

          <div className="cta">
            <h2>
              Start building the business you want to become.
            </h2>

            <p>
              Don’t wait until growth becomes difficult.
              Don’t wait until a funding opportunity appears.
              Don’t wait until your business becomes too complex.
            </p>

            <p>
              <b style={{ color: "#fff" }}>
                26 January 2027, Aba, Abia State, Nigeria
              </b>
            </p>

            <a
              className="btn light"
              href={REGISTER_URL}
            >
              Register for ₦5,000
              <Icon n="arrow" size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <div className="wrap">
          <b>CBRB 2027</b> is organised by Smartscale,
          with Starplux, Pal-J Press Africa and IGHub.
        </div>
      </footer>

    </Fragment>
  );
}
