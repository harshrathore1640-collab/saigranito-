export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-brand">
        SAI GRANITO<span>THE ART OF STONE</span>
      </div>
      <div className="footer-col">
        <h4>Explore</h4>
        <a href="#about">About Us</a>
        <a href="#mastery">Mastery</a>
        <a href="#stone">Stone</a>
        <a href="#art">Art</a>
        <a href="#material">Material</a>
      </div>
      <div className="footer-col">
        <h4>Discover</h4>
        <a href="#legacy">Our Legacy</a>
        <a href="#collections">Collections</a>
        <a href="#craft">Craft & Technology</a>
      </div>
      <div className="footer-col">
        <h4>Connect</h4>
        <p>
          Kishangarh, Rajasthan
          <br />
          India
        </p>
        <a href="mailto:info@saigranitoindia.com">Enquire ↗</a>
      </div>
      <div className="copyright">
        <span>
          © <span id="year">{new Date().getFullYear()}</span> Sai Granito India.
          All rights reserved.
        </span>
        <span>A Heda Group Company · Designed with intention</span>
      </div>
    </footer>
  );
}
