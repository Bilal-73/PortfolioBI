import { experiences, type Job } from "@/data/experience";

/** Short role name for the promotion track, e.g. "AI Associate Software Engineer" → "Associate SE". */
const shortRole = (role: string) => role.replace("Software Engineer", "SE").replace(/^AI (Associate)/, "$1");

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const word = (n: number, cap = false) => {
  const w = WORDS[n] ?? String(n);
  return cap ? w.charAt(0).toUpperCase() + w.slice(1) : w;
};

/**
 * Experience as a bento: the current role in a big card (with its promotion, when the
 * job right after it is the role it was promoted from), earlier jobs as smaller cards,
 * and a row of counts taken straight from the data.
 */
export function Experience() {
  if (!experiences.length) return null;
  const [current, ...rest] = experiences;
  const from: Job | undefined = current.promoted && rest[0]?.company === current.company ? rest[0] : undefined;
  const earlier = from ? rest.slice(1) : rest;
  const companies = new Set(experiences.map((j) => j.company)).size;
  const promotions = experiences.filter((j) => j.promoted).length;

  return (
    <section className="xp-sec" id="experience">
      <div className="in">
        <div className="eb">Experience</div>
        <h2 className="h2">
          From intern to <span>{current.role}.</span>
        </h2>
        <p className="lede">
          {word(companies, true)} {companies === 1 ? "company" : "companies"}
          {promotions > 0 && ` and ${word(promotions)} promotion${promotions > 1 ? "s" : ""}`} so far.
        </p>

        <div className="bento">
          <article className="bento-main" style={{ gridRow: `span ${Math.max(1, earlier.length)}` }} data-reveal>
            <span className="bento-now">
              <i aria-hidden /> Current role
            </span>
            <h3>{current.role}</h3>
            <div className="co">
              {current.company} · {current.location} · {current.duration}
            </div>
            {from && (
              <div className="promo-track" aria-label={`Promoted from ${from.role}`}>
                <span>
                  {shortRole(from.role)}
                  <small>{from.duration}</small>
                </span>
                <i aria-hidden>→</i>
                <span className="on">
                  {shortRole(current.role)}
                  <small>{current.duration}</small>
                </span>
              </div>
            )}
            {current.highlights.length ? (
              <ul>
                {current.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : (
              current.summary && <p className="sum">{current.summary}</p>
            )}
          </article>

          {earlier.map((j) => (
            <article className="bento-card" key={`${j.company}-${j.role}`} data-reveal>
              <div className="k">
                <span>{j.duration}</span>
                <span>{j.location}</span>
              </div>
              <h4>{j.role}</h4>
              <div className="co">{j.company}</div>
              {j.highlights.length > 0 ? (
                <ul>
                  {j.highlights.slice(0, 2).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : (
                j.summary && <p>{j.summary}</p>
              )}
            </article>
          ))}

          <dl className="bento-sum">
            <div>
              <dt>roles</dt>
              <dd>{experiences.length}</dd>
            </div>
            <div>
              <dt>companies</dt>
              <dd>{companies}</dd>
            </div>
            <div>
              <dt>{promotions === 1 ? "promotion" : "promotions"}</dt>
              <dd>{promotions}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
