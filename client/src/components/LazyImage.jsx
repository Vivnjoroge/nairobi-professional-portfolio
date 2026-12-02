import { useEffect, useRef, useState } from 'react';
import { useLowData } from '../context/LowDataContext.jsx';

/**
 * Responsive image frame with shimmer skeleton, smooth reveal, and optional editorial caption.
 */
export default function LazyImage({
  src = '',
  caption = '',
  className = '',
  alt = '',
  portrait = false,
  width = 800,
  height = 600,
  eager = false,
  onClick,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);
  const { enabled } = useLowData();

  const isExternal = /^https?:\/\//i.test(src);
  const resolvedSrc = src
    ? isExternal && enabled
      ? `${src}${src.includes('?') ? '&' : '?'}w=480`
      : src
    : undefined;

  useEffect(() => {
    setFailed(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [resolvedSrc]);

  const interactiveProps = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        onClick,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(e);
          }
        },
      }
    : {};

  return (
    <div
      className={`placeholder ${portrait ? 'portrait' : ''} ${loaded ? 'is-loaded' : ''} ${
        onClick ? 'is-clickable' : ''
      } ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
      {...interactiveProps}
    >
      {resolvedSrc && !failed && (
        <img
          ref={imgRef}
          className={`lazy-image ${loaded ? 'loaded' : ''}`}
          src={resolvedSrc}
          alt={alt || caption}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {caption && <span className="placeholder-caption">{caption}</span>}
    </div>
  );
}
