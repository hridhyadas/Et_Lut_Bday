import { LETTER_CONTENT } from '../data/content';
import CreamHeart from './CreamHeart';

export default function LetterSection({ onScrollNext }) {
  return (
    <section id="letter" className="section letter-section">
      <article className="letter-card" aria-label="Birthday Letter">
        <div className="letter-seal" aria-hidden="true">
          <CreamHeart className="letter-seal__heart" />
        </div>

        <h2 className="letter-greeting luxury-gradient-text">{LETTER_CONTENT.greeting}</h2>

        <div className="letter-body">
          {LETTER_CONTENT.paragraphs.map((paragraph, index) => {
            const isObj = typeof paragraph === 'object';
            const text = isObj ? paragraph.text : paragraph;
            const isHighlight = isObj && paragraph.highlight;
            return (
              <p key={index} className={isHighlight ? 'letter-body__highlight' : undefined}>
                {text}
              </p>
            );
          })}
        </div>

        <footer className="letter-footer">
          <p className="letter-closing">{LETTER_CONTENT.closing}</p>
          <p className="letter-signature luxury-gradient-text">{LETTER_CONTENT.signature}</p>
        </footer>
      </article>

      <button
        type="button"
        className="scroll-cue scroll-cue--inline"
        onClick={onScrollNext}
        aria-label="Swipe down to our memories gallery"
      >
        <span className="scroll-cue__label">Our Memories</span>
        <span className="scroll-cue__arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </section>
  );
}
