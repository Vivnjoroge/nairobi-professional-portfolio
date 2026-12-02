import { useEffect, useRef, useState } from 'react';
export default function StatCard({ value, label, suffix = '' }) {
  const [shown, setShown] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer.disconnect();
        if (reduce) {
          setShown(value);
          return;
        }
        let n = 0;
        const timer = setInterval(() => {
          n += Math.ceil(value / 30);
          if (n >= value) {
            setShown(value);
            clearInterval(timer);
          } else setShown(n);
        }, 35);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);
  return (
    <article ref={ref} className="stat-card">
      <strong>
        {shown}
        {suffix}
      </strong>
      <span>{label}</span>
    </article>
  );
}
