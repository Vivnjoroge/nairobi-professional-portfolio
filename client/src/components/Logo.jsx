import { Link } from 'react-router-dom';
export function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Nuru Studio home">
      <span className="logo-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 15a7 7 0 0114 0" stroke="white" strokeWidth="2" />
          <path
            d="M3 18h18M12 2v3M5.7 5.7l2 2M18.3 5.7l-2 2"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <strong>Nuru</strong>
      <span>Studio</span>
    </Link>
  );
}
