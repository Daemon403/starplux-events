import { useState, useEffect, useRef, Fragment } from "react";
import "./cbrb-2027.css";


const PAYMENT_URL = "https://your-payment-portal.com/cbrb-2027";
const REGISTRATION_ENDPOINT = "";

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
  ["When and where is it?", "25 January 2027 at 10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State, Nigeria. Further venue details will be sent to registered participants."],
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
  const target = new Date("2027-01-25T09:00:00+01:00").getTime();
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

function Nav({ theme, toggle, onRegister }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  const close = () => setOpen(false);

  // Closes the mobile menu on Escape, outside tap, or when the screen grows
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

          <button
            type="button"
            className="nav-register"
            onClick={() => {
              close();
              onRegister();
            }}
          >
            Register
          </button>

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

function Hero({ onRegister }) {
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
              <button type="button" className="btn" onClick={onRegister}>Register for ₦5,000</button>
              <a className="btn ghost" href="#ready">See what we cover</a>
            </div>
          </div>

          <aside className="ticket rise" style={d(0.3)} aria-label="Event details">
            <div className="t-top">
              <span>CBRB 2027</span>
              <span>Boardroom Masterclass</span>
            </div>

            <div className="t-date">
              <b>25</b>
              <span>January<br />2027</span>
            </div>

            <div className="t-rows">
              <div><span>Venue</span><b>10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State</b></div>
              <div><span>Time</span><b>10 A.M</b></div>
              <div><span>Registration</span><b>₦5,000</b></div>
            </div>

            <Countdown />

            <button type="button" className="btn" onClick={onRegister}>Secure your place</button>
          </aside>
        </div>
      </div>
    </header>
  );
}

/*EXPERIENCE SECTION*/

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

  // Pause for 3s after a user interaction
  const pauseAutoplay = () => {
    setUserPaused(true);
    clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setUserPaused(false), 3000);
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

/* REGISTRATION MODAL */

const EMPTY_FORM = { firstName: "", lastName: "", phone: "", email: "" };

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Enter your last name.";

  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    e.phone = "Enter a valid phone number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    e.email = "Enter a valid email address.";
  }
  return e;
}

function Field({ id, label, error, inputRef, ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-err` : undefined}
        {...props}
      />
      {error && (
        <span className="field-err" id={`${id}-err`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

function RegisterModal({ open, onClose }) {
  const [step, setStep] = useState("form");
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const firstRef = useRef(null);
  const payRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Lock page scroll, close on Escape, restore focus when closed
  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open]);

  // Move focus to the right control on each step
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      (step === "form" ? firstRef.current : payRef.current)?.focus();
    }, 60);
    return () => clearTimeout(t);
  }, [open, step]);

  if (!open) return null;

  const set = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitError("");

    if (REGISTRATION_ENDPOINT) {
      setSubmitting(true);
      try {
        const res = await fetch(REGISTRATION_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            phone: values.phone.trim(),
            email: values.email.trim(),
            event: "CBRB 2027",
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Request failed");
      } catch {
        setSubmitError("We couldn’t save your details. Please check your connection and try again.");
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
    }

    setStep("pay");
  };

  const startOver = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setStep("form");
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reg-title"
      >
        <button
          type="button"
          className="modal-x"
          onClick={onClose}
          aria-label="Close registration"
        >
          <Icon n="close" size={20} />
        </button>

        {step === "form" ? (
          <Fragment>
            <h2 id="reg-title">Reserve your seat</h2>
            <p className="sub">Tell us who’s coming. It takes less than a minute.</p>

            <form className="reg-form" onSubmit={submit} noValidate>
              <div className="name-row">
                <Field
                  id="reg-first"
                  label="First name"
                  inputRef={firstRef}
                  value={values.firstName}
                  onChange={set("firstName")}
                  error={errors.firstName}
                  autoComplete="given-name"
                  required
                />
                <Field
                  id="reg-last"
                  label="Last name"
                  value={values.lastName}
                  onChange={set("lastName")}
                  error={errors.lastName}
                  autoComplete="family-name"
                  required
                />
              </div>

              <Field
                id="reg-phone"
                label="Phone number"
                type="tel"
                inputMode="tel"
                placeholder="+234 801 234 5678"
                value={values.phone}
                onChange={set("phone")}
                error={errors.phone}
                autoComplete="tel"
                required
              />

              <Field
                id="reg-email"
                label="Email address"
                type="email"
                inputMode="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={set("email")}
                error={errors.email}
                autoComplete="email"
                required
              />

              {submitError && (
                <p className="form-err" role="alert">{submitError}</p>
              )}

              <button type="submit" className="btn" disabled={submitting}>
                {submitting ? "Saving…" : "Continue"}
                {!submitting && <Icon n="arrow" size={18} />}
              </button>
            </form>
          </Fragment>
        ) : (
          <div className="done">
            <span className="done-ic"><Icon n="check" size={30} /></span>

            <h2 id="reg-title">Great Businesses starts with Positive Action.</h2>
            <p>Click the Payment Button to Get Started.</p>

            <a className="btn" href={PAYMENT_URL} ref={payRef}>
              Get a Seat Now <Icon n="arrow" size={18} />
            </a>

            <button type="button" className="link-btn" onClick={startOver}>
              Use different details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CBRB2027() {
  const [theme, toggle] = useTheme();
  const [registerOpen, setRegisterOpen] = useState(false);

  const openRegister = () => setRegisterOpen(true);
  const closeRegister = () => setRegisterOpen(false);

  return (
    <Fragment>
      <Nav theme={theme} toggle={toggle} onRegister={openRegister} />

      <Hero onRegister={openRegister} />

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

            <section className="sec surface" id="flyer">
        <div className="wrap flyer-sec">
          <div className="flyer-copy">
            <h2>The Boardroom Masterclass.</h2>
            <p className="lead">
              A practical business growth experience for entrepreneurs, startup founders and business leaders.
            </p>
            <button type="button" className="btn" onClick={openRegister}>
              Register for ₦5,000 <Icon n="arrow" size={18} />
            </button>
          </div>

          <a
            className="flyer-frame"
            href="/cbrb-flyer.png"
            target="_blank"
            rel="noopener"
            aria-label="Open the CBRB 2027 flyer at full size"
          >
            <img
              src="/cbrb-flyer.png"
              alt="CBRB 2027 Boardroom Masterclass flyer: Building Businesses That Scale, Attract Funding and Last. 10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State. Ticket fee ₦5,000."
              width="1122"
              height="1402"
              loading="lazy"
            />
          </a>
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
              <div className="plogo">
                <img src="/smartscale.png" alt="Smartscale" />
              </div>

              <div className="plogo">
                <img src="/starplux.png" alt="Starplux" />
              </div>

              <div className="plogo has-name">
                <img src="/pal-j-press-africa.png" alt="" />
                <span>Pal-J Press Africa</span>
              </div>

              <div className="plogo">
                <img src="/Ighub.png" alt="IGHub" />
              </div>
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
            <h2>Start building your dream business.</h2>
            <p>
              Don’t wait until growth becomes difficult. Don’t wait until a funding opportunity appears. Don’t wait until your business becomes too complex.
            </p>
            <p>
              <b style={{ color: "#fff" }}>
                25 January 2027, 10 Calabar Street, Off Aba-Owerri Road, Aba, Abia State, Nigeria
              </b>
            </p>
            <button type="button" className="btn light" onClick={openRegister}>
              Register for ₦5,000 <Icon n="arrow" size={18} />
            </button>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <b>CBRB 2027</b> is organised by Smartscale, with Starplux, Pal-J Press Africa and IGHub.
        </div>
      </footer>

      <RegisterModal open={registerOpen} onClose={closeRegister} />
    </Fragment>
  );
}