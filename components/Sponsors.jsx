import { SPONSORS } from '@/lib/sponsors';

const featured = SPONSORS.find((s) => s.featured);
const rest = SPONSORS.filter((s) => !s.featured);

export default function Sponsors() {
  return (
    <div className="sponsors" id="sponsors" aria-labelledby="sponsorsTitle">
      <div className="sponsors__head" data-reveal="">
        <div>
          <span className="mono sponsors__eyebrow">Sponsored by</span>
          <h3 id="sponsorsTitle" className="sponsors__title">
            Sponsors &amp; Supporters
          </h3>
        </div>
        <p className="sponsors__note mono">Backing the builders of Prayagraj</p>
      </div>

      <div className="sponsors__grid">
        {featured && (
          <article className="sponsor-tile sponsor-tile--featured" data-reveal="">
            <span className="sponsor-tile__logo-wrap">
              <img
                className="sponsor-tile__logo sponsor-tile__logo--featured"
                src={featured.logo}
                alt={`${featured.name} logo`}
                loading="lazy"
              />
            </span>
            <div className="sponsor-tile__body">
              <span className="sponsor-tile__role mono">{featured.role}</span>
              <h4 className="sponsor-tile__name sponsor-tile__name--featured">{featured.name}</h4>
            </div>
          </article>
        )}

        {rest.map((s, i) => (
          <article
            key={s.name}
            className={`sponsor-tile${s.dark ? ' sponsor-tile--dark' : ''}`}
            data-reveal=""
            style={{ '--d': `${(i % 5) * 60}ms` }}
          >
            <span className="sponsor-tile__logo-wrap">
              <img
                className="sponsor-tile__logo"
                src={s.logo}
                alt={`${s.name} logo`}
                loading="lazy"
              />
            </span>
            <h4 className="sponsor-tile__name">{s.name}</h4>
          </article>
        ))}
      </div>
    </div>
  );
}
