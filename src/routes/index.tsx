  import { createFileRoute } from "@tanstack/react-router";
  import { useEffect, useState } from "react";
  import heroImg from "@/assets/hero-ambassador.jpg";
  import storyFarmer from "@/assets/story-farmer.jpg";
  import storyStudent from "@/assets/story-student.jpg";
  import storyShg from "@/assets/story-shg.jpg";
  import gRoad from "@/assets/gallery-road.jpg";
  import gSchool from "@/assets/gallery-school.jpg";
  import gFields from "@/assets/gallery-fields.jpg";
  import gPanchayat from "@/assets/gallery-panchayat.jpg";
  import gHealth from "@/assets/gallery-health.jpg";
  import gWomen from "@/assets/gallery-women.jpg";
  import socialRoad from "@/assets/social-road.jpg";
  import socialEdu from "@/assets/social-education.jpg";

  export const Route = createFileRoute("/")({
    head: () => ({
      meta: [
        { title: "सूर्यपुरा ग्राम विकास पोर्टल | Suryapura" },
        {
          name: "description",
          content:
            "Education, agriculture, roads, governance and digital transformation in Suryapura village — transparent, citizen-first, and built for the future.",
        },
        { property: "og:title", content: "सूर्यपुरा ग्राम विकास पोर्टल" },
        {
          property: "og:description",
          content:
            "A premium rural development portal showcasing Suryapura's transformation.",
        },
      ],
    }),
    component: Index,
  });

  /* ---------------- Nav ---------------- */
  function Nav() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 12);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
      { href: "#stats", label: "Statistics" },
      { href: "#initiatives", label: "Initiatives" },
      { href: "#timeline", label: "Timeline" },
      { href: "#stories", label: "Stories" },
      { href: "#governance", label: "Governance" },
      { href: "#contact", label: "Contact" },
    ];

    return (
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-background/80 border-b border-border shadow-[0_1px_0_oklch(0.88_0.02_75)]"
            : "bg-transparent"
        }`}
      >
        <div className="container-page flex h-16 md:h-20 items-center justify-between gap-4">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-saffron to-saffron-deep text-white shadow-[var(--shadow-glow)]">
              <span className="font-display text-xl font-black">सू</span>
            </div>
            <div className="min-w-0 leading-tight">
              <div className="font-hindi text-base md:text-lg font-bold truncate text-foreground">
                सूर्यपुरा
              </div>
              <div className="text-[10px] md:text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Gram Vikas Portal
              </div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm font-medium text-foreground/80 rounded-full hover:text-foreground hover:bg-secondary transition"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 text-sm">
            Contact Panchayat
          </a>
        </div>
      </header>
    );
  }

  /* ---------------- Hero ---------------- */
  function Hero() {
    return (
      <section id="top" className="relative overflow-hidden grain-bg pt-28 md:pt-36 pb-16 md:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
          style={{ background: "var(--gradient-saffron)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gradient-forest)" }}
        />
        <div className="container-page relative grid gap-12 lg:grid-cols-[1.05fr_1fr] items-center">
          <div className="animate-fade-in">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron-deep" />
              गाँव का विकास · देश का विकास
            </span>
            <h1 className="mt-6 font-hindi text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-ink">
              सूर्यपुरा <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-saffron)" }}
              >
                ग्राम विकास
              </span>{" "}
              पोर्टल
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
              A transparent, citizen-first window into our village's transformation —
              modern schools, empowered farmers, paved roads, digital governance and
              self-reliant women shaping a prosperous Suryapura.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#initiatives" className="btn-primary">
                Explore Development
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#stats" className="btn-ghost">Village Statistics</a>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["12k+", "Residents"],
                ["6", "Hamlets"],
                ["2021", "Initiated"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl md:text-3xl font-bold text-forest-deep">{n}</dt>
                  <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden border border-border shadow-[var(--shadow-elevated)] bg-card">
              <img
                src={heroImg}
                alt="Visionary rural development ambassador in Suryapura village at golden hour"
                width={1536}
                height={1024}
                className="w-full h-[480px] md:h-[580px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent text-white">
                <div className="font-hindi text-lg md:text-xl">"हर गाँव सशक्त, हर नागरिक समर्थ।"</div>
                <div className="mt-1 text-xs uppercase tracking-[0.2em] opacity-80">Vision · 2026</div>
              </div>
            </div>
            <div className="absolute -left-6 -bottom-6 hidden md:block card-soft p-4 w-56">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Live</div>
              <div className="mt-1 font-display text-2xl font-bold text-forest-deep">100%</div>
              <div className="text-xs text-muted-foreground">Digital panchayat services</div>
            </div>
            <div className="absolute -right-4 -top-4 hidden md:block card-soft p-4 w-52">
              <div className="text-xs uppercase tracking-widest text-saffron-deep">Award</div>
              <div className="mt-1 text-sm font-semibold text-ink">Best Smart Village 2025</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Stats ---------------- */
  const stats = [
    { n: "05", l: "Schools Modernized", d: "Smart-classroom upgrades across primary & secondary", icon: "school" },
    { n: "2,500", l: "Farmers Supported", d: "Through KCC, drip irrigation & FPO linkages", icon: "farm" },
    { n: "32 KM", l: "Roads Developed", d: "All-weather connectivity to every hamlet", icon: "road" },
    { n: "100%", l: "Digital Panchayat", d: "Certificates, ledgers and grievances online", icon: "digital" },
    { n: "1,200", l: "Students Benefited", d: "Scholarships, tablets and STEM kits", icon: "students" },
    { n: "50", l: "Self Help Groups", d: "Women-led enterprises and micro-finance", icon: "shg" },
  ];

  const Icon = ({ name }: { name: string }) => {
    const common = "h-6 w-6";
    switch (name) {
      case "school":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/></svg>);
      case "farm":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20c2-6 6-9 8-9s6 3 8 9"/><path d="M12 11V4"/><path d="M9 7c1 1 2 2 3 2s2-1 3-2"/></svg>);
      case "road":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21 9 3"/><path d="m19 21-4-18"/><path d="M12 7v2M12 13v2M12 19v.01"/></svg>);
      case "digital":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>);
      case "students":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5"/></svg>);
      case "shg":
        return (<svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M15 20c0-2 2-3.5 4-3.5"/></svg>);
      default:
        return null;
    }
  };

  function Stats() {
    return (
      <section id="stats" className="section-pad bg-secondary/40">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Village Statistics</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink max-w-2xl">
                Measurable progress, openly reported.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Every number below is sourced from panchayat ledgers and updated quarterly.
              Transparency is the foundation of trust.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((s) => (
              <div key={s.l} className="card-soft card-soft-hover p-7 group">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-saffron/15 to-saffron/5 text-saffron-deep border border-saffron/20">
                    <Icon name={s.icon} />
                  </div>
                  <div className="font-display text-4xl md:text-5xl font-bold text-forest-deep tabular-nums">
                    {s.n}
                  </div>
                </div>
                <div className="mt-6 text-base font-semibold text-ink">{s.l}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Initiatives ---------------- */
  const initiatives = [
    { t: "Education", d: "Smart classrooms, tablets and STEM kits across five schools, mentored by alumni.", k: "1,200+ students", icon: "students", img: gSchool },
    { t: "Agriculture", d: "Drip irrigation, soil-health cards and direct-to-mandi linkages for 2,500 farmers.", k: "+38% yield", icon: "farm", img: gFields },
    { t: "Road Infrastructure", d: "32 km of all-weather roads connecting every hamlet to the highway and markets.", k: "32 km paved", icon: "road", img: gRoad },
    { t: "Digital Governance", d: "Birth, caste, income and land records issued in minutes at the Panchayat e-kiosk.", k: "100% online", icon: "digital", img: gPanchayat },
    { t: "Women's Empowerment", d: "50 self-help groups running textile, dairy and food-processing micro-enterprises.", k: "₹1.2 Cr revenue", icon: "shg", img: gWomen },
    { t: "Healthcare", d: "Daily OPD, tele-consultation, maternal care camps and a 24×7 ambulance.", k: "98% immunization", icon: "school", img: gHealth },
  ];

  function Initiatives() {
    return (
      <section id="initiatives" className="section-pad">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Development Initiatives</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink">
              Six pillars holding up a self-reliant Suryapura.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Each initiative is led by a citizen committee, audited by the Gram Sabha,
              and tracked on this portal in real time.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((i) => (
              <article key={i.t} className="card-soft card-soft-hover overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={i.img}
                    alt={i.t}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 chip !bg-background/90 !text-ink !border-border">
                    {i.k}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest/10 text-forest-deep">
                      <Icon name={i.icon} />
                    </span>
                    <h3 className="text-xl font-semibold text-ink">{i.t}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
                  <a href="#contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep hover:gap-2.5 transition-all">
                    Learn more
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Timeline ---------------- */
  const milestones = [
    { y: "2021", t: "Vision Adopted", d: "Gram Sabha ratifies a five-year transformation roadmap." },
    { y: "2022", t: "Roads & Water", d: "12 km of primary roads paved; piped water reaches 80% of homes." },
    { y: "2023", t: "Smart Schools", d: "All five schools digitized; 600 tablets distributed to students." },
    { y: "2024", t: "Digital Panchayat", d: "Every certificate and ledger goes online via the e-kiosk." },
    { y: "2025", t: "Women-Led Enterprise", d: "50 SHGs cross ₹1 Cr in collective annual revenue." },
    { y: "2026", t: "Smart Village Award", d: "Recognised as a national model for inclusive rural growth." },
  ];

  function Timeline() {
    return (
      <section id="timeline" className="section-pad bg-forest-deep text-cream relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 30% 20%, oklch(0.72 0.18 55 / 0.4), transparent 50%)" }} />
        <div className="container-page relative">
          <div className="max-w-2xl">
            <span className="eyebrow !text-gold">Transformation Timeline</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-cream">
              Five years. One village. A measurable arc of progress.
            </h2>
          </div>
          <ol className="mt-16 relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m, idx) => (
              <li
                key={m.y}
                className="relative rounded-2xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-saffron to-saffron-deep text-white font-bold text-sm shadow-[var(--shadow-glow)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-3xl font-bold text-gold">{m.y}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-cream">{m.t}</h3>
                <p className="mt-2 text-sm text-cream/75 leading-relaxed">{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  /* ---------------- Stories ---------------- */
  const stories = [
    {
      img: storyFarmer,
      name: "Ramesh Patel",
      role: "Farmer · Hamlet 3",
      quote:
        "Drip irrigation cut my water bill in half and my wheat yield rose by 40%. The mandi link gives me a fair price every season.",
    },
    {
      img: storyStudent,
      name: "Anjali Verma",
      role: "Class 10 · Suryapura School",
      quote:
        "The digital classroom changed everything. I now study with the same content as students in the city — and I want to be an engineer.",
    },
    {
      img: storyShg,
      name: "Lakshmi Devi & SHG",
      role: "Sakhi Mandal · Self Help Group",
      quote:
        "We started with ₹500 each. Today our handloom collective earns over ₹6 lakh a year and employs 24 women from the village.",
    },
  ];

  function Stories() {
    return (
      <section id="stories" className="section-pad">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <span className="eyebrow">Featured Success Stories</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink">
                Real lives, transformed.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Behind every statistic is a citizen who chose to dream bigger.
              These are three of Suryapura's many.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {stories.map((s) => (
              <figure key={s.name} className="card-soft card-soft-hover overflow-hidden flex flex-col">
                <img src={s.img} alt={s.name} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="p-7 flex flex-col flex-1">
                  <svg className="h-8 w-8 text-saffron mb-3" viewBox="0 0 24 24" fill="currentColor"><path d="M7 7h4v4H7c0 3 2 5 4 5v2c-4 0-6-3-6-7V7Zm10 0h4v4h-4c0 3 2 5 4 5v2c-4 0-6-3-6-7V7Z"/></svg>
                  <blockquote className="text-base md:text-lg text-ink leading-relaxed flex-1">
                    "{s.quote}"
                  </blockquote>
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="font-semibold text-ink">{s.name}</div>
                    <div className="text-sm text-muted-foreground">{s.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Governance ---------------- */
  function Governance() {
    const services = [
      "Birth & death certificates",
      "Income & caste certificates",
      "Land record (खसरा / खतौनी)",
      "Property tax & water bills",
      "Grievance redressal",
      "MGNREGA work tracking",
      "Pension & scholarship status",
      "RTI requests",
    ];
    return (
      <section id="governance" className="section-pad bg-secondary/40">
        <div className="container-page grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Panchayat & Governance</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink">
              Transparent by design. <br />
              <span className="italic text-saffron-deep">Citizen-first by default.</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Every rupee, every record, every resolution — published openly. The
              Suryapura e-Panchayat replaces paper queues with a few clicks at the
              village kiosk, on a phone, or at home.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              {[
                ["48 hrs", "Avg. service time"],
                ["₹0", "Bribes reported"],
                ["12", "Open Gram Sabhas / yr"],
                ["100%", "Records digitized"],
              ].map(([n, l]) => (
                <div key={l} className="card-soft p-5">
                  <div className="font-display text-2xl font-bold text-forest-deep">{n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-soft p-8 md:p-10">
            <h3 className="font-display text-2xl font-bold text-ink">Citizen Services Available Online</h3>
            <p className="mt-2 text-sm text-muted-foreground">All 8 services available 24×7 at the e-kiosk and via the Suryapura Citizen app.</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/60 transition">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7"/></svg>
                  </span>
                  <span className="text-sm font-medium text-ink">{s}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-5 rounded-2xl border border-saffron/30 bg-saffron/5 flex items-start gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-ink">Next Gram Sabha</div>
                <div className="text-sm text-muted-foreground">Saturday, 11 July 2026 · 10:00 AM · Panchayat Bhavan. All citizens welcome. Agenda published 7 days in advance.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Gallery ---------------- */
  const gallery = [
    { img: gRoad, label: "All-weather roads", span: "row-span-2" },
    { img: gFields, label: "Irrigated farmlands" },
    { img: gSchool, label: "Modernized school" },
    { img: gWomen, label: "Sakhi Mandal at work", span: "row-span-2" },
    { img: gPanchayat, label: "e-Panchayat kiosk" },
    { img: gHealth, label: "Health sub-centre" },
  ];

  function Gallery() {
    return (
      <section className="section-pad">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Village Gallery</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink max-w-2xl">
                Glimpses of Suryapura today.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
            {gallery.map((g, i) => (
              <figure
                key={i}
                className={`relative overflow-hidden rounded-2xl group ${g.span ?? ""}`}
              >
                <img src={g.img} alt={g.label} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-medium translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  {g.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Campaigns (social posts) ---------------- */
  function Campaigns() {
    const items = [
      { img: socialRoad, t: "नई सड़क विकास परियोजना पूर्ण", d: "32 km of all-weather rural roads completed across six hamlets, connecting Suryapura to the district highway." },
      { img: socialEdu, t: "डिजिटल शिक्षा अभियान से विद्यार्थियों को नई दिशा", d: "1,200 students equipped with tablets, smart classrooms and STEM curriculum across five village schools." },
    ];
    return (
      <section className="section-pad bg-secondary/40">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Public Campaigns</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-ink">From the Panchayat newsroom.</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {items.map((it) => (
              <article key={it.t} className="card-soft card-soft-hover overflow-hidden">
                <img src={it.img} alt={it.t} loading="lazy" width={1024} height={1024} className="w-full aspect-square object-cover" />
                <div className="p-6">
                  <h3 className="font-hindi text-2xl font-bold text-ink">{it.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Contact ---------------- */
  function Contact() {
    return (
      <section id="contact" className="section-pad">
        <div className="container-page">
          <div className="rounded-[2rem] overflow-hidden grid lg:grid-cols-[1.1fr_1fr] bg-gradient-to-br from-forest-deep to-forest text-cream shadow-[var(--shadow-elevated)]">
            <div className="p-8 md:p-14">
              <span className="eyebrow !text-gold">Contact</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold">
                Visit, write or call the <span className="italic text-gold">Panchayat Bhavan</span>.
              </h2>
              <p className="mt-5 text-cream/80 max-w-md">
                Citizens, NGOs, researchers and development partners are welcome.
                Office hours: Monday–Saturday, 9:00 AM – 5:00 PM.
              </p>
              <dl className="mt-10 grid sm:grid-cols-2 gap-6">
                {[
                  ["Address", "Panchayat Bhavan, Suryapura Village, Tehsil Aalipur, District Banaras, Uttar Pradesh — 221001"],
                  ["Sarpanch", "Smt. Geeta Devi\n+91 98765 43210"],
                  ["Development Officer", "Shri Arun Kumar\n+91 98765 43211"],
                  ["Email", "panchayat@suryapura.gov.in\ndev@suryapura.gov.in"],
                ].map(([t, v]) => (
                  <div key={t}>
                    <dt className="text-xs uppercase tracking-widest text-gold">{t}</dt>
                    <dd className="mt-1 text-sm md:text-base whitespace-pre-line text-cream/90">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <form
              className="p-8 md:p-14 bg-white/5 backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-white/10"
              onSubmit={(e) => { e.preventDefault(); alert("धन्यवाद! Your message has been received."); }}
            >
              <h3 className="font-display text-2xl font-bold text-cream">Send a message</h3>
              <div className="mt-6 space-y-4">
                {[
                  { l: "Full name", t: "text", p: "Your name" },
                  { l: "Email or phone", t: "text", p: "you@example.com" },
                ].map((f) => (
                  <label key={f.l} className="block">
                    <span className="text-xs uppercase tracking-widest text-gold">{f.l}</span>
                    <input type={f.t} required placeholder={f.p} className="mt-2 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-cream placeholder:text-cream/50 outline-none focus:border-saffron focus:bg-white/15 transition" />
                  </label>
                ))}
                <label className="block">
                  <span className="text-xs uppercase tracking-widest text-gold">Message</span>
                  <textarea required rows={4} placeholder="How can the Panchayat help?" className="mt-2 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-cream placeholder:text-cream/50 outline-none focus:border-saffron focus:bg-white/15 transition resize-none" />
                </label>
                <button type="submit" className="btn-primary w-full !justify-center">
                  Submit message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Footer ---------------- */
  function Footer() {
    return (
      <footer className="bg-ink text-cream pt-16 pb-8">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-saffron to-saffron-deep text-white">
                  <span className="font-display text-xl font-black">सू</span>
                </div>
                <div>
                  <div className="font-hindi text-lg font-bold">सूर्यपुरा</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-cream/60">Gram Vikas Portal</div>
                </div>
              </div>
              <p className="mt-5 text-sm text-cream/70 max-w-sm leading-relaxed">
                An open, citizen-first portal showcasing Suryapura's transformation across
                education, agriculture, infrastructure and digital governance.
              </p>
            </div>
            {[
              { h: "Explore", l: [["Statistics", "#stats"], ["Initiatives", "#initiatives"], ["Timeline", "#timeline"], ["Stories", "#stories"]] },
              { h: "Citizen", l: [["e-Panchayat", "#governance"], ["Gram Sabha", "#governance"], ["Grievances", "#contact"], ["RTI", "#contact"]] },
              { h: "Office", l: [["Contact", "#contact"], ["Gallery", "#gallery"], ["Campaigns", "#campaigns"], ["Sarpanch", "#contact"]] },
            ].map((col) => (
              <div key={col.h}>
                <div className="text-xs uppercase tracking-widest text-gold">{col.h}</div>
                <ul className="mt-4 space-y-2">
                  {col.l.map(([n, h]) => (
                    <li key={n}>
                      <a href={h} className="text-sm text-cream/80 hover:text-saffron transition">{n}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 items-center">
            <div className="text-xs text-cream/60">
              © {new Date().getFullYear()} Suryapura Gram Panchayat. Built with pride for a self-reliant village.
            </div>
            <div className="flex items-center gap-3">
              {["twitter", "facebook", "youtube", "instagram"].map((s) => (
                <a key={s} href="#" aria-label={s} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream/80 hover:bg-saffron hover:text-white hover:border-saffron transition">
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  const SocialIcon = ({ name }: { name: string }) => {
    const p = "h-4 w-4";
    switch (name) {
      case "twitter": return <svg className={p} viewBox="0 0 24 24" fill="currentColor"><path d="M18 4h3l-7 8 8 10h-6l-5-6-6 6H2l8-9L2 4h6l4 5 6-5Z"/></svg>;
      case "facebook": return <svg className={p} viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7c0-1 .5-2 2-2h2V1.5C16.7 1.4 15.5 1 14 1c-3 0-5 2-5 5v4H6v4h3v8h4Z"/></svg>;
      case "youtube": return <svg className={p} viewBox="0 0 24 24" fill="currentColor"><path d="M22 12s0-4-.5-5.5C21 5 20 4 18.5 4 16 3.5 12 3.5 12 3.5s-4 0-6.5.5C4 4 3 5 2.5 6.5 2 8 2 12 2 12s0 4 .5 5.5C3 19 4 20 5.5 20.5c2.5.5 6.5.5 6.5.5s4 0 6.5-.5C20 20 21 19 21.5 17.5 22 16 22 12 22 12ZM10 15V9l5 3-5 3Z"/></svg>;
      case "instagram": return <svg className={p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>;
      default: return null;
    }
  };

  /* ---------------- Page ---------------- */
  function Index() {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Nav />
        <Hero />
        <Stats />
        <Initiatives />
        <Timeline />
        <Stories />
        <Governance />
        <div id="gallery"><Gallery /></div>
        <div id="campaigns"><Campaigns /></div>
        <Contact />
        <Footer />
      </main>
    );
  }
