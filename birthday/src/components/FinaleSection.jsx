import CreamHeart from './CreamHeart';

export default function FinaleSection({ onScrollTop }) {
  return (
    <section id="finale" className="section finale-section">
      <div className="finale-card">
        <span className="finale-kicker">Always &amp; Forever</span>
        <h2 className="finale-title">
          <span className="finale-title__text">Happy Birthday Etta</span>
          <CreamHeart className="finale-heart" />
        </h2>
        <div className="hero-divider" />
        <p className="finale-love">Love you a lot.</p>
        <p className="finale-signoff">By your Luttu Ponn</p>

        <button type="button" className="back-to-top" onClick={onScrollTop}>
          Back to Top
        </button>
      </div>
    </section>
  );
}
