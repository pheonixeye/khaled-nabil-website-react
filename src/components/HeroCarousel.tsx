import { useEffect, useCallback } from 'react';
import { getPBFileUrl } from '../hooks/usePocketBase';
import type { RecordModel } from 'pocketbase';
import './HeroCarousel.css';

interface Props {
  slides: RecordModel[];
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export default function HeroCarousel({ slides, currentSlide, onSlideChange }: Props) {
  const next = useCallback(() => {
    onSlideChange((currentSlide + 1) % slides.length);
  }, [slides.length, currentSlide, onSlideChange]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next, slides.length]);

  if (slides.length === 0) return null;

  return (
    <>
      <div className="hero-carousel">
        {slides.map((slide, index) => {
          const imageUrl = getPBFileUrl(slide, slide.image);
          return (
            <div
              key={slide.id}
              className={`hero-carousel-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={imageUrl} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
            </div>
          );
        })}
        <div className="hero-carousel-overlay" />
      </div>

      {slides.length > 1 && (
        <div className="hero-carousel-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`hero-carousel-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => onSlideChange(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
