import { useEffect, useRef, useState } from 'react';
import { useLowData } from '../context/LowDataContext.jsx';

/** Responsive image frame with optional slideshow and editorial caption. */
export default function LazyImage({
  src = '',
  slides = [],
  caption = '',
  className = '',
  alt = '',
  portrait = false,
  width = 800,
  height = 600,
  eager = false,
  intervalMs = 5000,
  onClick,
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState('');
  const [failedSrc, setFailedSrc] = useState('');
  const imgRef = useRef(null);
  const { enabled } = useLowData();
  const sources = (slides.length ? slides : [src]).filter(Boolean);
  const currentSrc = sources.length ? sources[slideIndex % sources.length] : '';
  const isExternal = /^https?:\/\//i.test(currentSrc);
  const resolvedSrc = currentSrc
    ? isExternal && enabled
      ? `${currentSrc}${currentSrc.includes('?') ? '&' : '?'}w=480`
      : currentSrc
    : '';
  const loaded = Boolean(resolvedSrc) && loadedSrc === resolvedSrc;
  const failed = Boolean(resolvedSrc) && failedSrc === resolvedSrc;
  const canSlide = sources.length > 1;

  useEffect(() => {
    setSlideIndex(0);
  }, [sources.join('|')]);

  useEffect(() => {
    if (!canSlide || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSlideIndex((index) => (index + 1) % sources.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [canSlide, intervalMs, sources.length]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoadedSrc(resolvedSrc);
    }
  }, [resolvedSrc]);

  const interactiveProps = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        onClick,
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick(event);
          }
        },
      }
    : {};

  return (
    <div
      className={`placeholder ${portrait ? 'portrait' : ''} ${loaded ? 'is-loaded' : ''} ${
        onClick ? 'is-clickable' : ''
      } ${canSlide ? 'has-slideshow' : ''} ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
      {...interactiveProps}
    >
      {resolvedSrc && !failed && (
        <img
          key={resolvedSrc}
          ref={imgRef}
          className={`lazy-image ${loaded ? 'loaded' : ''}`}
          src={resolvedSrc}
          alt={alt || caption}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoadedSrc(resolvedSrc)}
          onError={() => setFailedSrc(resolvedSrc)}
        />
      )}
      {caption && <span className="placeholder-caption">{caption}</span>}
    </div>
  );
}
