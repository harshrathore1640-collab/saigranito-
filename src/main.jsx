import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { detailData } from "./details";
import DetailView from "./DetailView";
import Footer from "./Footer";
import "./styles.css";
import About from "./About";
import heroPoster from "../hero-poster.jpg";

const about = { title: "About Us", video: "about-us.mp4" };

const videos = import.meta.glob(
  "../{about-web,about-us,two,three,four,five,mastery,stone,art,six}.mp4",
  { eager: true, import: "default" },
);
const fallbackVideos = { "mastery.mp4": "two.mp4", "stone.mp4": "three.mp4", "art.mp4": "four.mp4", "six.mp4": "two.mp4" };
const videoUrl = (name) => videos["../" + name] || videos["../" + fallbackVideos[name]];
const titles = {
  material: (
    <>
      MATERIAL
      <br />
      ALCHEMISTS
    </>
  ),
  legacy: (
    <>
      A LIVING
      <br />
      LEGACY
    </>
  ),
  collections: (
    <>
      FIND YOUR
      <br />
      STONE.
    </>
  ),
  craft: (
    <>
      BEYOND
      <br />
      THE SURFACE
    </>
  ),
};

function Navigation({ open, setOpen }) {
  const [scrolled, setScrolled] = useState(window.scrollY > 80);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className={scrolled ? "topbar scrolled" : "topbar"} id="topbar">
        <button
          className="menu-toggle"
          id="menuOpen"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
        <a className="wordmark" href="#home" aria-label="Sai Granito home">
          SAI <b>GRANITO</b>
        </a>
        <span aria-hidden="true" />
      </header>
      <div
        className={open ? "panel open" : "panel"}
        id="panel"
        inert={!open}
        aria-hidden={!open}
      >
        <button
          className="panel-close"
          id="menuClose"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
        <nav className="panel-nav">
          {[
            "Home",
            "About Us",
            "Mastery",
            "Stone",
            "Art",
            "Material",
            "Legacy",
            "Contact",
          ].map((label) => (
            <a
              key={label}
              href={label === "About Us" ? "#about" : "#" + label.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="panel-note">Sai Granito India · Heda Group</div>
      </div>
    </>
  );
}

function Slide({ id, data, target = "detail-" + id }) {
  const content = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(content.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={"slide " + id} id={id}>
      <video
        className="media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        src={videoUrl(data.video)}
      />
      <div className="veil" />
      <div
        ref={content}
        className={visible ? "centered reveal in" : "centered reveal"}
      >
        <h2 className={titles[id] ? "slide-title small" : "slide-title"}>
          {titles[id] || data.title}
        </h2>
        <button
          className="view-link detail-trigger"
          data-detail={id}
          onClick={() => (location.hash = target)}
        >
          Discover <span>↗</span>
        </button>
      </div>
    </section>
  );
}

function currentDetail() {
  if (location.hash === "#about") return about;
  const id = location.hash.match(/^#detail-([a-z]+)$/)?.[1];
  return Object.hasOwn(detailData, id) ? detailData[id] : null;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [detail, setDetail] = useState(currentDetail);
  function closeDetail() {
    history.replaceState(null, "", location.pathname + location.search);
    setDetail(null);
  }

  useEffect(() => {
    const sync = () => setDetail(currentDetail());
    window.addEventListener("hashchange", sync);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (!menu && !detail) return;
    document.body.style.overflow = "hidden";
    function escape(event) {
      if (event.key !== "Escape") return;
      if (menu) setMenu(false);
      else closeDetail();
    }
    document.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", escape);
    };
  }, [menu, detail]);

  return (
    <>
      <Navigation open={menu} setOpen={setMenu} />
      <main>
        <section className="slide hero" id="home">
          <video
            className="media"
            autoPlay
            muted
            loop
            playsInline
            src={videoUrl("about-web.mp4")}
            poster={heroPoster}
          />
          <div className="veil" />
          <div className="hero-center">
            <h1>
              SAI <span>GRANITO</span>
            </h1>
          </div>
          <a className="scroll-cue" href="#about-us">
            Discover
          </a>
        </section>
        <Slide
          id="about-us"
          data={{ title: "ABOUT US", video: about.video }}
          target="about"
        />
        {Object.entries(detailData).map(([id, data]) => (
          <Slide key={id} id={id} data={data} />
        ))}
      </main>
      <DetailView
        data={detail}
        video={detail && videoUrl(detail.video)}
        close={closeDetail}
      >
        {detail === about && (
          <About close={closeDetail} />
        )}
      </DetailView>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
