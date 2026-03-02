import React, { useState } from 'react';
import '../../styles/gallery.css';

const defaultImages = [
  '/images/gym1.jpg',
  '/images/gym2.jpg',
  '/images/gym3.jpg',
  '/images/gym4.jpg',
  '/images/gymhome.jpg'
];

function Gallery() {
  const [lightboxImg, setLightboxImg] = useState(null);

  const openLightbox = (img) => {
    setLightboxImg(img);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImg(null);
    document.body.style.overflow = '';
  };

  return (
    <div className="gallery-page" id="gallery-page">
      <div className="page-header">
        <span className="section-badge"><i className="fas fa-camera" /> Look Inside</span>
        <h1 className="section-title">The IronZone <span className="gradient-text">Experience</span></h1>
        <p>Take a tour of our elite facilities and community in action.</p>
      </div>

      <section className="gallery-section">
        <div className="container">
          <div className="gallery-grid">
            {defaultImages.map((img, idx) => (
              <div
                key={idx}
                className={`gallery-item ${idx === 0 ? 'featured' : ''} fade-in`}
                onClick={() => openLightbox(img)}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <img src={img} alt={`Facility view ${idx + 1}`} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span>View Details</span>
                </div>
                <div className="gallery-view-icon">
                  <i className="fas fa-search-plus" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
            <i className="fas fa-times" />
          </button>
          <img src={lightboxImg} alt="Enlarged view" className="lightbox-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}

export default Gallery;
