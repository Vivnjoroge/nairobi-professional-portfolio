import { useLocation } from 'react-router-dom';
export default function WhatsAppButton() {
  const location = useLocation();
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '254700000000';
  const text = location.pathname.startsWith('/contact')
    ? 'Hi Wanjiru, I’d like to check availability for my event.'
    : 'Hi Wanjiru, I’d like to check availability for my wedding.';
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wanjiru on WhatsApp"
    >
      <svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 3.5A11.8 11.8 0 0012.1 0C5.5 0 .2 5.3.2 11.9c0 2.1.6 4.1 1.6 5.9L.1 24l6.4-1.7a12 12 0 005.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.3-6.2-3.6-8.3z" />
      </svg>
    </a>
  );
}
