import CreamHeart from './CreamHeart';

export default function HeroSection({ onScrollNext }) {
  return (
    <section id="home" className="section hero-section">
      {/* Luxury ambient halo behind the title */}
      <div className="hero-halo" aria-hidden="true" />

      <div className="hero-inner">
        <span className="hero-eyebrow">To My Favourite Person - My Personal ChatGPT</span>

        {/* Decorative corner ornaments */}
        <div className="hero-ornament-wrap" aria-hidden="true">
          <span className="hero-ornament hero-ornament--tl" />
          <span className="hero-ornament hero-ornament--tr" />

          <h1 className="hero-title">
            {/* Shimmer layer sits behind the gradient text */}
            <span className="hero-title__shimmer" aria-hidden="true">Happy Birthday Etta</span>
            <span className="luxury-gradient-text hero-title__text">Happy Birthday Etta</span>
            <CreamHeart />
          </h1>

          <span className="hero-ornament hero-ornament--bl" />
          <span className="hero-ornament hero-ornament--br" />
        </div>

        <div className="hero-divider hero-divider--glow" />

        <p className="hero-sub">Some people come into our lives and change everything for the better. You are that person for me.</p>
      </div>

      <button
        type="button"
        className="scroll-cue"
        onClick={onScrollNext}
        aria-label="Scroll down to letter"
      >
        <span className="scroll-cue__label">Scroll</span>
        <span className="scroll-cue__arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </section>
  );
}
