import { useEffect, useRef, useState } from "react";

const number = (value) => String(value).padStart(2, "0");

function Gallery({ images, title }) {
  const gallery = useRef(null);
  const [current, setCurrent] = useState(1);
  function step() {
    const [first, second] = gallery.current.children;
    return second.offsetLeft - first.offsetLeft;
  }
  function move(direction) {
    gallery.current.scrollBy({ left: direction * step(), behavior: "smooth" });
  }
  function update() {
    const index = Math.round(gallery.current.scrollLeft / step());
    setCurrent(Math.min(images.length, Math.max(1, index + 1)));
  }

  return (
    <div className="detail-gallery-wrap">
      <div
        className="detail-gallery"
        id="detailGallery"
        ref={gallery}
        onScroll={update}
      >
        {images.map(([src, caption], index) => (
          <figure className="gallery-slide" key={src}>
            <img src={src} alt={title + " — " + caption} loading="lazy" />
            <figcaption className="gallery-caption">
              {number(index + 1)} / {caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-controls">
        <span className="gallery-count">
          A CLOSER LOOK · <span id="galleryCurrent">{number(current)}</span> /{" "}
          {number(images.length)}
        </span>
        <div className="gallery-buttons">
          <button
            id="galleryPrev"
            aria-label="Previous image"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            id="galleryNext"
            aria-label="Next image"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailHeroVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    el.muted = true;
    el.defaultMuted = true;
    const play = () => el.play()?.catch(() => {});
    el.addEventListener("canplay", play);
    const frame = requestAnimationFrame(play);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("canplay", play);
      el.pause();
    };
  }, [src]);
  return <video ref={ref} autoPlay muted loop playsInline preload="auto" src={src} />;
}

export default function DetailView({ data, video, close, children }) {
  const view = useRef(null);
  useEffect(() => {
    if (data && view.current) view.current.scrollTop = 0;
  }, [data]);
  return (
    <div
      className={data ? "detail-view open" : "detail-view"}
      id="detailView"
      ref={view}
      aria-hidden={!data}
      inert={!data}
    >
      <div className="detail-top">
        <button className="detail-back" id="detailBack" onClick={close}>
          <span>←</span> Back to experience
        </button>
        <div className="detail-wordmark">
          SAI <b>GRANITO</b>
        </div>
      </div>
      {children ||
        (data && (
          <div key={data.title} id="detailMount">
            <section className="detail-hero">
              <DetailHeroVideo key={video} src={video} />
              <div className="detail-hero-copy">
                <div className="detail-kicker">{data.kicker}</div>
                <h2>{data.title}</h2>
              </div>
            </section>
            <section className="detail-content">
              <div className="detail-intro">
                <h3>{data.heading}</h3>
                <p>{data.text}</p>
              </div>
              <Gallery images={data.images} title={data.title} />
              <div className="detail-facts">
                {data.facts.map(([label, text]) => (
                  <div className="detail-fact" key={label}>
                    <strong>{label}</strong>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="detail-contact">
                <h3>Have a project in mind?</h3>
                <a href="#contact" className="detail-enquire" onClick={close}>
                  Enquire with Sai Granito ↗
                </a>
              </div>
            </section>
          </div>
        ))}
    </div>
  );
}
