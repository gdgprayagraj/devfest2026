import SkipLink from '@/components/SkipLink';
import ScrollProgress from '@/components/ScrollProgress';
import SvgSprite from '@/components/SvgSprite';
import SiteHeader from '@/components/SiteHeader';
import MobileMenu from '@/components/MobileMenu';
import SiteFooter from '@/components/SiteFooter';
import ToTop from '@/components/ToTop';
import './agenda.css';
import { PREVIOUS_SPEAKERS } from '@/lib/previousSpeakers';
import { CONFIRMED_SPEAKERS } from '@/lib/speakers';
import { GDG_EVENT_URL, breadcrumbJsonLd } from '@/lib/siteConfig';

export const metadata = {
  title: {
    absolute: "Agenda & Schedule — DevFest Prayagraj 2026"
  },
  description: "Explore the full 19 December 2026 schedule (10:30 AM – 6:30 PM IST), workshops, breakout sessions, and confirmed speakers at NCZCC, Civil Lines, Prayagraj.",
  alternates: {
    canonical: "/agenda"
  },
  openGraph: {
    title: "Agenda & Schedule — DevFest Prayagraj 2026",
    description: "Full-day conference schedule, hands-on workshops, and confirmed GDE speakers for DevFest Prayagraj 2026 at NCZCC.",
    type: "website",
    url: "/agenda",
    images: [{ url: "/assets/img/og.png", width: 1200, height: 630, alt: "Agenda & Schedule — DevFest Prayagraj 2026" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Agenda & Schedule — DevFest Prayagraj 2026",
    description: "Full-day conference schedule, hands-on workshops, and confirmed GDE speakers for DevFest Prayagraj 2026 at NCZCC.",
    images: ["/assets/img/og.png"]
  }
};

const agendaJsonLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Agenda", path: "/agenda" },
]);

export default function AgendaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agendaJsonLd) }} />
      <SkipLink />
      <ScrollProgress />
      <SvgSprite />
      <SiteHeader current="agenda" />
      <MobileMenu />
      <main id="main">
        {/* ================= HERO ================= */}
        <section className="agenda-page-hero">
          <div className="container">
            <a className="back-btn" href="/">
              <svg className="ic" style={{ transform: "rotate(180deg)" }}>
                <use href="#i-arrow" />
              </svg>
              {" "}Back to Home
            </a>
            <div>
              <span className="agenda-tag mono">SATURDAY · 19 DECEMBER 2026 · 10:30 AM – 6:30 PM IST · NCZCC</span>
            </div>
            <h1 className="section-title">{"Schedule & Sessions"}</h1>
            <p className="section-intro" style={{ maxWidth: "680px", margin: "0 auto" }}>
              One stage, two labs and a demo carnival. Here is how the day runs from morning check-in through the closing cohort photo.
            </p>
          </div>
        </section>

        {/* ================= PROGRAMME ================= */}
        <section className="section programme" id="programme">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <h2 className="section-title" data-reveal="" style={{ "--d": "80ms" }}>
                  One day.
                  <br />
                  Every{" "}
                  <em>current.</em>
                </h2>
              </div>
              <div className="section-intro" data-reveal="" style={{ "--d": "140ms" }}>
                <p>
                  A single day, shaped around you: big-room ideas in the morning, hands-on labs in the afternoon, and the hallway track all day long.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", marginTop: "12px" }}>
                  <button className="btn btn--light btn--small js-calendar" type="button" aria-haspopup="dialog" style={{ padding: "6px 14px", fontSize: "13px" }}>
                    <svg className="ic">
                      <use href="#i-calendar" />
                    </svg>
                    {" "}
                    <span>Add to calendar</span>
                  </button>
                  <a className="btn btn--ink btn--small" href="/speakers" style={{ padding: "6px 14px", fontSize: "13px" }}>
                    <span>Meet Speakers</span>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="programme__controls" data-reveal="">
              <div className="tabs" role="tablist" aria-label="Filter programme">
                <button className="tab is-active" role="tab" aria-selected="true" data-filter="all">All</button>
                {" "}
                <button className="tab" role="tab" aria-selected="false" data-filter="main">Main stage</button>
                {" "}
                <button className="tab" role="tab" aria-selected="false" data-filter="workshop">Workshops</button>
                {" "}
                <button className="tab" role="tab" aria-selected="false" data-filter="breakout">Breakouts</button>
              </div>
              <span className="programme__date mono">SAT · 19.12.2026 · 10:30–18:30 IST</span>
            </div>
            <div className="agenda" id="agenda">
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">09:30</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Check-in</span>
                  <h3>{"Registration, Badge Collection & Networking"}</h3>
                  <p>Doors open for participant check-in, attendee badge pick-up, morning tea, and hallway networking.</p>
                </div>
                <div className="agenda-item__room">Atrium</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">10:30</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Opening Keynote</span>
                  <h3>{"Welcome & DevFest ’26 Kickoff — Ankit Kumar Verma & Hridyesh Gupta"}</h3>
                  <p>Opening remarks from GDG Prayagraj Organizer Ankit Kumar Verma and Co-organizer &amp; Facilitator Hridyesh Gupta.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:00</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 1 · ML &amp; AI</span>
                  <h3>{"Nitin Tiwari — Applied Machine Learning & Generative AI"}</h3>
                  <p>Insights from Lead Data Scientist (Zelar) and Google Developer Expert in Machine Learning. Final talk title to be announced.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:45</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 2 · Firebase &amp; Agentic AI</span>
                  <h3>{"Srushti Raybhoge — Agentic AI & Robust Architecture"}</h3>
                  <p>Google Developer Expert in Firebase &amp; full-stack engineer bridging scalable architecture with agentic AI. Final talk title to be announced.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">12:30</div>
                <div className="agenda-item__dot agenda-item__dot--red" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 3 · Mobile &amp; Cloud AI</span>
                  <h3>{"Pankaj Rai — Next-Gen Mobile & AI Interactions"}</h3>
                  <p>Google Developer Expert (Cloud AI, Firebase, Android) &amp; US Patent Holder on handheld AI innovation. Final talk title to be announced.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">13:15</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Break</span>
                  <h3>{"Lunch & Networking Break"}</h3>
                  <p>Relax, recharge, and connect with fellow developers, speakers, community partners, and mentors.</p>
                </div>
                <div className="agenda-item__room">Lawn</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">14:15</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Hands-on Lab</span>
                  <h3>{"Parallel Workshop: Gemini & Gemma Agentic Track"}</h3>
                  <p>Guided technical workshop exploring Gemini models, Gemma tooling, and building practical AI workflows.</p>
                </div>
                <div className="agenda-item__room">AI Lab</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">14:15</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Hands-on Lab</span>
                  <h3>{"Parallel Workshop: Firebase & Modern Web Track"}</h3>
                  <p>Interactive builder sprint covering Firebase app architecture, web performance, and deployment best practices.</p>
                </div>
                <div className="agenda-item__room">Build Studio</div>
              </article>
              <article className="agenda-item" data-room="breakout">
                <div className="agenda-item__time">15:30</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 4 · Payments &amp; Product</span>
                  <h3>{"Namrata More — Crafting User-Centric Payment Products"}</h3>
                  <p>GDE for Payments, WTM Ambassador, and Product Manager at OneCard. Final talk title to be announced.</p>
                </div>
                <div className="agenda-item__room">Cloud Room</div>
              </article>
              <article className="agenda-item" data-room="breakout">
                <div className="agenda-item__time">16:15</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 5 · AI Product &amp; GTM</span>
                  <h3>{"Shruti Tiwari — Product Strategy & AI-Led Narratives"}</h3>
                  <p>B2B SaaS Product Marketing Leader at GenRocket &amp; WTM Ambassador, alongside GDE Saurabh Mishra. Final talk titles to be announced.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">17:15</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Showcase</span>
                  <h3>{"Demo Carnival & Community Recognition"}</h3>
                  <p>Showcase of standout hackathon builds, GDE Engineering spotlight with Saurabh Mishra, and community awards.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">18:00</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Close · Ends 18:30</span>
                  <h3>{"Closing Ceremony, Community Photo & High Tea"}</h3>
                  <p>Group photograph of the GDG Prayagraj cohort, closing remarks, swag distribution, and one last chai at the confluence.</p>
                </div>
                <div className="agenda-item__room">Atrium</div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= SPEAKERS ================= */}
        <section className="section speakers" id="speakers">
          <div className="speakers__marquee" aria-hidden="true">
            <div className="speakers__marquee-track">
              <span>Voices of DevFest ’26</span>
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
              {" "}
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
              {" "}
              <span>Voices of DevFest ’26</span>
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
              {" "}
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
              {" "}
              <span>Voices of DevFest ’26</span>
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
              {" "}
              <svg className="ic">
                <use href="#i-mic" />
              </svg>
            </div>
          </div>
          <div className="container">
            <div className="section-label" data-reveal="">
              <span>04</span>
              {" "}The stage
            </div>
            <div className="speakers__grid">
              <div className="speakers__copy">
                <h2 className="section-title" data-reveal="" style={{ "--d": "60ms" }}>
                  Voices on the{" "}
                  <em>Stage.</em>
                </h2>
                <p className="lede" data-reveal="" style={{ "--d": "120ms" }}>
                  Leading Google Developer Experts (GDEs), product leaders and community builders delivering practical, production-tested insights.
                </p>
                <div className="speakers__actions" data-reveal="" style={{ "--d": "180ms" }}>
                  <a className="btn btn--ink magnetic" href="/speakers">
                    <span>Full speakers page</span>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                  {" "}
                  <a className="btn btn--ghost magnetic" href={GDG_EVENT_URL} target="_blank" rel="noopener noreferrer">
                    <span>GDG event page</span>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                </div>
                <div className="past-stages" data-reveal="" style={{ "--d": "240ms" }}>
                  <span className="mono">{"Featured organizations & communities"}</span>
                  <div>
                    <strong>Google Developer Experts</strong>
                    <span>·</span>
                    <strong>Women Techmakers</strong>
                    <span>·</span>
                    <strong>GDG Prayagraj</strong>
                  </div>
                </div>
              </div>
              <div className="speaker-slots" data-reveal="" style={{ "--d": "120ms" }}>
                <article className="slot-card">
                  <span className="slot-card__plus">
                    <svg className="ic">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                  {" "}
                  <span className="mono">GDE · Payments &amp; WTM</span>
                  <h3>Namrata More</h3>
                  <p>Google Developer Expert for Payments, Women Techmakers Ambassador, and Product Manager at OneCard.</p>
                  <span className="slot-card__foot">Speaker · DevFest ’26</span>
                </article>
                <article className="slot-card slot-card--offset">
                  <span className="slot-card__plus">
                    <svg className="ic">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                  {" "}
                  <span className="mono">GDE · Firebase &amp; AI</span>
                  <h3>Srushti Raybhoge</h3>
                  <p>Google Developer Expert in Firebase and full-stack engineer bridging architecture with agentic AI.</p>
                  <span className="slot-card__foot">Speaker · DevFest ’26</span>
                </article>
                <article className="slot-card">
                  <span className="slot-card__plus">
                    <svg className="ic">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                  {" "}
                  <span className="mono">GDE · Cloud AI &amp; Android</span>
                  <h3>Pankaj Rai</h3>
                  <p>Google Developer Expert and US Patent Holder shaping next-generation mobile and AI experiences.</p>
                  <span className="slot-card__foot">Speaker · DevFest ’26</span>
                </article>
              </div>
            </div>
            <div className="speaker-wall">
              <div className="speaker-wall__head" data-reveal="">
                <h3>
                  Confirmed{" "}
                  <em>Speakers.</em>
                </h3>
                <a className="speaker-wall__badge" href="/speakers">View Bios &amp; Profiles →</a>
              </div>
              <div className="speaker-wall__grid">
                {CONFIRMED_SPEAKERS.map((sp, idx) => (
                  <article
                    key={sp.name}
                    className={`speaker-card speaker-card--${sp.color} tilt`}
                    data-reveal=""
                    style={{ "--d": `${idx * 70}ms` }}
                  >
                    <div className="speaker-card__top">
                      <div className="speaker-card__avatar">
                        <img
                          src={sp.photo}
                          alt={sp.name}
                          className="speaker-card__img"
                          width="78"
                          height="78"
                          loading="lazy"
                        />
                      </div>
                      <span className="speaker-card__track">{sp.track}</span>
                    </div>
                    <h4>{sp.name}</h4>
                    <p className="speaker-card__role">{sp.role} · {sp.company}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= PREVIOUS SPEAKERS ================= */}
        <section className="section previous-speakers" id="previous-speakers">
          <div className="container">
            <div className="speaker-wall__head" data-reveal="">
              <div>
                <div className="section-label" style={{ marginBottom: "8px" }}>
                  <span>05</span> Past editions
                </div>
                <h3>
                  Previous{" "}
                  <em>Speakers.</em>
                </h3>
              </div>
              <span className="speaker-wall__badge">DevFest Alumni</span>
            </div>
            <div className="speaker-wall__grid">
              {PREVIOUS_SPEAKERS.map((sp, idx) => (
                <article
                  key={sp.name}
                  className={`speaker-card speaker-card--${sp.color || 'blue'} tilt`}
                  data-reveal=""
                  style={{ "--d": `${idx * 70}ms` }}
                >
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src={sp.photo} alt={sp.name} className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">{sp.organization}</span>
                  </div>
                  <h4>{sp.name}</h4>
                  <p className="speaker-card__role">{sp.title}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ToTop />
    </>
  );
}
