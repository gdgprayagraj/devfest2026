import SkipLink from '@/components/SkipLink';
import ScrollProgress from '@/components/ScrollProgress';
import SvgSprite from '@/components/SvgSprite';
import SiteHeader from '@/components/SiteHeader';
import MobileMenu from '@/components/MobileMenu';
import SiteFooter from '@/components/SiteFooter';
import ToTop from '@/components/ToTop';
import './agenda.css';
import { PREVIOUS_SPEAKERS } from '@/lib/previousSpeakers';

export const metadata = {
  title: {
    absolute: "Agenda & Speakers — DevFest Prayagraj 2026"
  },
  description: "Explore the full schedule, workshops, breakout sessions, and speaker line-up for DevFest Prayagraj 2026.",
  alternates: {
    canonical: "/agenda"
  },
  openGraph: {
    title: "Agenda & Speakers — DevFest Prayagraj 2026",
    description: "Explore the complete schedule, keynote sessions, hands-on workshops, and confirmed GDE speakers for DevFest Prayagraj 2026 at NCZCC.",
    type: "website",
    url: "/agenda",
    images: [{ url: "/assets/img/og.png", width: 1200, height: 630, alt: "Agenda & Speakers — DevFest Prayagraj 2026" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Agenda & Speakers — DevFest Prayagraj 2026",
    description: "Explore the complete schedule, keynote sessions, hands-on workshops, and confirmed GDE speakers for DevFest Prayagraj 2026 at NCZCC.",
    images: ["/assets/img/og.png"]
  }
};

const agendaJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://devfest-prayagraj-2026.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Agenda & Speakers", item: "https://devfest-prayagraj-2026.vercel.app/agenda" }
  ]
};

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
              <span className="agenda-tag mono">SATURDAY · 19 DECEMBER 2026 · NCZCC</span>
            </div>
            <h1 className="section-title">{"Schedule & Speakers"}</h1>
            <p className="section-intro" style={{ maxWidth: "680px", margin: "0 auto" }}>
              One stage, two labs and a demo carnival. Here is how the day runs, from the first chai to the last group photo.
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
              <span className="programme__date mono">SAT · 19.12.2026 · NCZCC</span>
            </div>
            <div className="agenda" id="agenda">
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">09:00</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Entry</span>
                  <h3>{"Entry & Welcome Ceremony"}</h3>
                  <p>Participant registration, badge collection, welcome address, and community networking.</p>
                </div>
                <div className="agenda-item__room">Atrium</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">09:30</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Celebration</span>
                  <h3>Cake Cutting Ceremony</h3>
                  <p>Official kickoff celebrating the spirit of DevFest with community members and leaders.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">10:00</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Keynote</span>
                  <h3>{"Opening Keynote & Community Vision"}</h3>
                  <p>Welcome address by Ankit Kumar Verma and GDG Prayagraj leads on the technology confluence in the Sangam city.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">10:30</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 1</span>
                  <h3>Speaker reveal soon.</h3>
                  <p>{"A Web & Open Source talk. The speaker and title drop with the final agenda."}</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:10</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 2</span>
                  <h3>Speaker reveal soon.</h3>
                  <p>{"An AI & Cloud talk. The speaker and title drop with the final agenda."}</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:40</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 3</span>
                  <h3>Speaker reveal soon.</h3>
                  <p>{"An Android & Mobile talk. The speaker and title drop with the final agenda."}</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">12:20</div>
                <div className="agenda-item__dot agenda-item__dot--red" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Session 4</span>
                  <h3>Speaker reveal soon.</h3>
                  <p>A Machine Learning talk. The speaker and title drop with the final agenda.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item agenda-item--break" data-room="all">
                <div className="agenda-item__time">13:00</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Break</span>
                  <h3>{"Lunch & Networking Break"}</h3>
                  <p>Relax, recharge, and connect with fellow developers, speakers, community partners and mentors.</p>
                </div>
                <div className="agenda-item__room">Lawn</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">14:00</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Hands-on Lab</span>
                  <h3>{"Parallel Workshop: Gemini CLI & MCP Integration"}</h3>
                  <p>Hands-on deep dive guided by industry experts — build and deploy functional tools connected to Gemini models.</p>
                </div>
                <div className="agenda-item__room">AI Lab</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">14:00</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Hands-on Lab</span>
                  <h3>{"Parallel Workshop: Firebase & Android Modern Tooling"}</h3>
                  <p>Guided sprint setting up Firebase backend services and Jetpack Compose state architecture.</p>
                </div>
                <div className="agenda-item__room">Build Studio</div>
              </article>
              <article className="agenda-item" data-room="breakout">
                <div className="agenda-item__time">15:30</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Breakout</span>
                  <h3>Speaker reveal soon.</h3>
                  <p>{"An AI & Cloud fireside talk. The speaker and title drop with the final agenda."}</p>
                </div>
                <div className="agenda-item__room">Cloud Room</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">16:30</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Showcase</span>
                  <h3>{"Demo Carnival & Community Recognition"}</h3>
                  <p>Showcase of standout hackathon builds, community awards, and mentor felicitations.</p>
                </div>
                <div className="agenda-item__room">Main stage</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">17:30</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Close</span>
                  <h3>{"Closing Ceremony, Community Photo & High Tea"}</h3>
                  <p>Group photograph of the GDG Prayagraj cohort, swag distribution, and one last chai at the confluence.</p>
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
                  Leading Google Developer Experts (GDEs), open-source architects and community builders delivering practical, production-tested insights.
                </p>
                <div className="speakers__actions" data-reveal="" style={{ "--d": "180ms" }}>
                  <a className="btn btn--ink magnetic" href="#speakers">
                    <span>View all speakers</span>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                  {" "}
                  <a className="btn btn--ghost magnetic" href="https://gdg.community.dev/gdg-prayagraj/" target="_blank" rel="noopener">
                    <span>Join community</span>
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
                    <strong>Wikimedia Foundation</strong>
                    <span>·</span>
                    <strong>TFUG</strong>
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
                  <span className="mono">GDE · Firebase &amp; Web</span>
                  <h3>Vrijraj Singh</h3>
                  <p>Tech Lead and Google Developer Expert for Firebase &amp; Web from GDG Jalandhar.</p>
                  <span className="slot-card__foot">Speaker · DevFest ’26</span>
                </article>
                <article className="slot-card">
                  <span className="slot-card__plus">
                    <svg className="ic">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                  {" "}
                  <span className="mono">Zelar · Data Science</span>
                  <h3>Nitin Tiwari</h3>
                  <p>Lead Data Scientist at Zelar and Google Developer Expert in Machine Learning.</p>
                  <span className="slot-card__foot">Speaker · DevFest ’26</span>
                </article>
              </div>
            </div>
            <div className="speaker-wall">
              <div className="speaker-wall__head" data-reveal="">
                <h3>
                  Featured{" "}
                  <em>Speakers.</em>
                </h3>
                <span className="speaker-wall__badge">2026 Line-up</span>
              </div>
              <div className="speaker-wall__grid">
                <article className="speaker-card speaker-card--blue tilt" data-reveal="">
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/Namrata_More_Xd6Ag2Q.webp" alt="Namrata More" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">GDE · WTM</span>
                  </div>
                  <h4>Namrata More</h4>
                  <p className="speaker-card__role">GDE for Payments &amp; WTM Ambassador · Product Manager, OneCard</p>
                </article>
                <article className="speaker-card speaker-card--green tilt" data-reveal="" style={{ "--d": "70ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/WhatsApp Image 2026-03-28 at 11.14.17_jbQ2uQi.webp" alt="Saurabh Mishra" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">Speaker</span>
                  </div>
                  <h4>Saurabh Mishra</h4>
                  <p className="speaker-card__role">DevFest Prayagraj 2026 Speaker</p>
                </article>
                <article className="speaker-card speaker-card--yellow tilt" data-reveal="" style={{ "--d": "140ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/blob_9S0HREo.webp" alt="Srushti Raybhoge" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">Firebase</span>
                  </div>
                  <h4>Srushti Raybhoge</h4>
                  <p className="speaker-card__role">Google Developer Expert in Firebase</p>
                </article>
                <article className="speaker-card speaker-card--red tilt" data-reveal="" style={{ "--d": "210ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/blob_UswuBWw.webp" alt="Pankaj Rai" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">Cloud AI · Firebase</span>
                  </div>
                  <h4>Pankaj Rai</h4>
                  <p className="speaker-card__role">Google Developer Expert · Cloud AI, Firebase, Android</p>
                </article>
                <article className="speaker-card speaker-card--blue tilt" data-reveal="" style={{ "--d": "280ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/Vrijraj Singh.webp" alt="Vrijraj Singh" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">Firebase &amp; Web</span>
                  </div>
                  <h4>Vrijraj Singh</h4>
                  <p className="speaker-card__role">GDG Jalandhar · Tech Lead | GDE For Firebase &amp; Web</p>
                </article>
                <article className="speaker-card speaker-card--green tilt" data-reveal="" style={{ "--d": "350ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/Ravi Rawal.png" alt="Ravi Rawal" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">OLX India</span>
                  </div>
                  <h4>Ravi Rawal</h4>
                  <p className="speaker-card__role">Principal Engineer · OLX India</p>
                </article>
                <article className="speaker-card speaker-card--yellow tilt" data-reveal="" style={{ "--d": "420ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/Shruti Tiwari.webp" alt="Shruti Tiwari" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">GenRocket</span>
                  </div>
                  <h4>Shruti Tiwari</h4>
                  <p className="speaker-card__role">B2B SaaS Product Marketing Leader · GenRocket</p>
                </article>
                <article className="speaker-card speaker-card--red tilt" data-reveal="" style={{ "--d": "490ms" }}>
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img src="/assets/speakers/Nitin Tiwari.webp" alt="Nitin Tiwari" className="speaker-card__img" width="78" height="78" loading="lazy" />
                    </div>
                    <span className="speaker-card__track">Zelar</span>
                  </div>
                  <h4>Nitin Tiwari</h4>
                  <p className="speaker-card__role">Lead Data Scientist · Zelar</p>
                </article>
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