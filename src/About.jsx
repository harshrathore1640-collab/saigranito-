import { sections, headline, closing } from "./aboutContent.json";
import "./about.css";

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map(({ year, title, company, text }) => (
        <li key={company}>
          <div className="year">{year}</div>
          <div>
            <div className="detail-kicker">{title}</div>
            <h4>{company}</h4>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function About({ video, close }) {
  return (
    <article className="about">
      <header className="detail-hero">
        <video src={video} muted autoPlay loop playsInline aria-hidden="true" />
        <div className="detail-hero-copy">
          <div className="detail-kicker">{sections[0].label}</div>
          <h2>{sections[0].title}</h2>
        </div>
      </header>
      {sections.map(
        ({ label, title, heading, paragraphs, milestones, products }) => (
          <section className="about-section" key={label}>
            <div>
              {!heading && <div className="detail-kicker">{label}</div>}
              <h3>{heading || title}</h3>
            </div>
            <div>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {products && (
                <ul>
                  {products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
              )}
            </div>
            {milestones && <Timeline items={milestones} />}
          </section>
        ),
      )}
      <div className="about-end">
        <h3>{headline}</h3>
        <p>{closing}</p>
        <a className="detail-enquire" href="#contact" onClick={close}>
          Enquire with Sai Granito ↗
        </a>
      </div>
    </article>
  );
}
