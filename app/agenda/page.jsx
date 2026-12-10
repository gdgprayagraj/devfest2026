import SkipLink from '@/components/SkipLink';
import ScrollProgress from '@/components/ScrollProgress';
import SvgSprite from '@/components/SvgSprite';
import SiteHeader from '@/components/SiteHeader';
import MobileMenu from '@/components/MobileMenu';
import SiteFooter from '@/components/SiteFooter';
import ToTop from '@/components/ToTop';
import './agenda.css';
import { breadcrumbJsonLd } from '@/lib/siteConfig';

export const metadata = {
  title: {
    absolute: "Agenda & Schedule — DevFest Prayagraj 2026"
  },
  description: "Explore the final 19 December 2026 schedule (10:00 AM – 5:30 PM IST) — lightning talks, parallel workshops, expo hour and confirmed speakers at NCZCC, Civil Lines, Prayagraj.",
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
              <span className="agenda-tag mono">SATURDAY · 19 DECEMBER 2026 · 10:00 AM – 5:30 PM IST · NCZCC</span>
            </div>
            <h1 className="section-title">{"Schedule & Sessions"}</h1>
            <p className="section-intro" style={{ maxWidth: "680px", margin: "0 auto" }}>
              One stage, two labs and an expo floor. Here is how the day runs from morning check-in through the closing group photo.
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
                <button className="tab" role="tab" aria-selected="false" data-filter="breakout">Expo</button>
              </div>
              <span className="programme__date mono">SAT · 19.12.2026 · 10:00–17:30 IST</span>
            </div>
            <div className="agenda" id="agenda">
              <article className="agenda-item" data-room="breakout">
                <div className="agenda-item__time">By 10</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Pre-show</span>
                  <h3>{"Startup Showcase & Live Band"}</h3>
                  <p>Doors open on the expo floor with startup demos and a live band to set the tone for the day.</p>
                </div>
                <div className="agenda-item__room">Expo Zone</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">10:00</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Check-in</span>
                  <h3>{"Registration & Check-in"}</h3>
                  <p>Collect your attendee badge, grab morning tea, and settle in before the opening keynote.</p>
                </div>
                <div className="agenda-item__room">Entrance</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:00</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Opening Keynote</span>
                  <h3>{"Opening, Welcome & Keynote"}</h3>
                  <p>GDG Prayagraj opens DevFest ’26 with welcome remarks and the headline keynote for the day.</p>
                </div>
                <div className="agenda-item__room">AUDI</div>
              </article>
              <article className="agenda-item" data-room="main">
                <div className="agenda-item__time">11:15</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Lightning Talks · Until 13:15</span>
                  <h3>{"6 Lightning Talks × 20 Minutes + Photo"}</h3>
                  <p>Six rapid-fire talks from the community, wrapping up with a group photograph.</p>
                </div>
                <div className="agenda-item__room">AUDI</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">13:30</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 13:30–14:30</span>
                  <h3>{"Inference PyTorch Models on TPUs with TorchTP — Nitin Tiwari"}</h3>
                  <p>Hands-on lab with Nitin Tiwari, Lead Data Scientist at Zelar and Google Developer Expert in Machine Learning.</p>
                </div>
                <div className="agenda-item__room">Lab 1</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">13:30</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 13:30–14:30</span>
                  <h3>{"AI & ML Workshop — Saurabh Mishra"}</h3>
                  <p>Practical AI and machine learning workshop with Google Developer Expert Saurabh Mishra.</p>
                </div>
                <div className="agenda-item__room">Lab 2</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">13:30</div>
                <div className="agenda-item__dot agenda-item__dot--red" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 13:30–14:30</span>
                  <h3>{"On-Device AI: Building Intelligent Applications with Gemini Nano & Google AI Edge — Pankaj Rai"}</h3>
                  <p>Pankaj Rai, Google Developer Expert and US Patent Holder, on shipping intelligent AI experiences on-device.</p>
                </div>
                <div className="agenda-item__room">AUDI</div>
              </article>
              <article className="agenda-item" data-room="breakout">
                <div className="agenda-item__time">14:30</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Break · 14:30–15:30</span>
                  <h3>{"Lunch + Expo Hour"}</h3>
                  <p>Lunch alongside the expo — Startup Alley, project stalls, college club stalls, the Portfolio Desk and robotics demo.</p>
                </div>
                <div className="agenda-item__room">Expo Zone</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">16:00</div>
                <div className="agenda-item__dot agenda-item__dot--blue" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 16:00–17:00</span>
                  <h3>{"Automate Your Work with AI — Shruti Tiwari"}</h3>
                  <p>Shruti Tiwari, B2B SaaS product marketing leader at GenRocket and Women Techmakers Ambassador.</p>
                </div>
                <div className="agenda-item__room">Lab 2</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">16:00</div>
                <div className="agenda-item__dot agenda-item__dot--yellow" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 16:00–17:00</span>
                  <h3>{"AI in Your App, Not Just in Your Prompts — Srushti Raybhoge"}</h3>
                  <p>Srushti Raybhoge, Google Developer Expert in Firebase, on embedding AI inside real applications.</p>
                </div>
                <div className="agenda-item__room">Lab 1</div>
              </article>
              <article className="agenda-item" data-room="workshop">
                <div className="agenda-item__time">16:00</div>
                <div className="agenda-item__dot agenda-item__dot--green" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Parallel Workshop · 16:00–17:00</span>
                  <h3>{"No-Code & Low-Code App Creation — Advanced — Namrata More"}</h3>
                  <p>Namrata More, GDE for Payments and Product Manager at OneCard, on building apps without the boilerplate.</p>
                </div>
                <div className="agenda-item__room">AUDI</div>
              </article>
              <article className="agenda-item" data-room="all">
                <div className="agenda-item__time">16:30</div>
                <div className="agenda-item__dot agenda-item__dot--ink" />
                <div className="agenda-item__main">
                  <span className="agenda-item__kind">Close · Ends 17:30</span>
                  <h3>{"Swags & Wrap-Up"}</h3>
                  <p>Awards, closing remarks and the group photograph — plus swag for the community.</p>
                </div>
                <div className="agenda-item__room">AUDI</div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ToTop />
    </>
  );
}
