import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/content';

function getColumnCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

export default function GallerySection({ onScrollNext }) {
  const [activeId, setActiveId] = useState(null);
  const [columnCount, setColumnCount] = useState(getColumnCount);

  useEffect(() => {
    const onResize = () => setColumnCount(getColumnCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const columns = Array.from({ length: columnCount }, () => []);
  GALLERY_PHOTOS.forEach((photo, index) => {
    columns[index % columnCount].push(photo);
  });

  const handleCardClick = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="gallery" className="section gallery-section">
      <header className="section-header">
        <p className="section-kicker">Captured Moments</p>
        <h2 className="section-title">
          <span className="luxury-gradient-text">Our Little Gallery</span>
        </h2>
        <p className="section-subtitle">Hover over each photograph to read its memory</p>
      </header>

      <div className="staggered-grid">
        {columns.map((colPhotos, colIndex) => {
          const offsetClass =
            columnCount > 1 && colIndex === 1
              ? 'staggered-column--offset'
              : columnCount === 3 && colIndex === 2
                ? 'staggered-column--offset-sm'
                : '';

          return (
            <div key={colIndex} className={`staggered-column ${offsetClass}`}>
              {colPhotos.map((photo) => {
                const isActive = activeId === photo.id;
                return (
                  <figure
                    key={photo.id}
                    className={`memory-card memory-card--${photo.aspect} ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleCardClick(photo.id)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCardClick(photo.id);
                      }
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="memory-card__media"
                      loading="lazy"
                    />
                    <figcaption className="memory-card__overlay">
                      <span className="memory-card__date">{photo.date}</span>
                      <h3 className="memory-card__title">{photo.title}</h3>
                      <p className="memory-card__message">{photo.memory}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="scroll-cue scroll-cue--inline"
        onClick={onScrollNext}
        aria-label="Scroll down to final wish"
      >
        <span className="scroll-cue__label">One Last Note</span>
        <span className="scroll-cue__arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </section>
  );
}
