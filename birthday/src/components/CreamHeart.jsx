import { useId } from 'react';

/**
 * Crisp inline cream-gold SVG heart that never clips across fonts or gradient text spans.
 */
export default function CreamHeart({ className = 'hero-heart' }) {
  const gradientId = useId();

  return (
    <span className={className} aria-label="heart">
      <svg viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="55%" stopColor="#f7e3b5" />
            <stop offset="100%" stopColor="#e4b972" />
          </linearGradient>
        </defs>
        <path
          d="M16 28.2C16 28.2 2.5 19.6 2.5 10.1C2.5 5.6 6 2.2 10.3 2.2C12.9 2.2 15.1 3.5 16 5.4C16.9 3.5 19.1 2.2 21.7 2.2C26 2.2 29.5 5.6 29.5 10.1C29.5 19.6 16 28.2 16 28.2Z"
          fill={`url(#${gradientId})`}
        />
      </svg>
    </span>
  );
}
