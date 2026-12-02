/**
 * Stylized vector map card of Nuru Studio's Nairobi area (Kilimani / Ngong Rd).
 */
export default function NairobiMap() {
  return (
    <article className="nairobi-map-card" aria-label="Map of Nuru Studio in Kilimani, Nairobi">
      <div className="nairobi-map-canvas">
        <svg viewBox="0 0 480 300" className="nairobi-map-svg" aria-hidden="true">
          <defs>
            <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E7E0D6" strokeWidth="0.7" />
            </pattern>
            <radialGradient id="pin-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C2410C" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="480" height="300" fill="#F7F3EC" />
          <rect width="480" height="300" fill="url(#map-grid)" />

          {/* Green parks: Arboretum / Karura / Ngong Racecourse */}
          <path d="M295,18 Q365,12 420,45 Q435,90 380,108 Q318,98 295,55 Z" fill="#DDE8DA" />
          <path d="M22,195 Q76,182 115,222 Q98,278 30,278 Z" fill="#DDE8DA" />

          {/* Secondary roads */}
          <path d="M0,110 Q140,126 260,92 T480,115" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M120,0 Q145,120 185,300" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M320,0 Q305,150 345,300" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M40,245 Q210,195 460,210" fill="none" stroke="#FFFFFF" strokeWidth="5" />

          {/* Primary roads: Ngong Road & Argwings Kodhek */}
          <path d="M0,225 Q185,172 285,142 T480,82" fill="none" stroke="#E9DFD1" strokeWidth="11" />
          <path d="M0,225 Q185,172 285,142 T480,82" fill="none" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M85,55 Q215,112 375,142" fill="none" stroke="#E9DFD1" strokeWidth="8" />
          <path d="M85,55 Q215,112 375,142" fill="none" stroke="#FFFFFF" strokeWidth="5" />

          {/* Neighborhood labels */}
          <text x="64" y="255" className="map-label">
            KAREN
          </text>
          <text x="205" y="114" className="map-label">
            KILIMANI
          </text>
          <text x="342" y="66" className="map-label">
            ARBORETUM
          </text>
          <text x="388" y="168" className="map-label">
            CBD
          </text>

          {/* Studio Marker */}
          <circle cx="242" cy="146" r="36" fill="url(#pin-glow)" className="map-pulse-ring" />
          <circle cx="242" cy="146" r="10" fill="#FFFFFF" stroke="#C2410C" strokeWidth="4" />
          <circle cx="242" cy="146" r="3.5" fill="#C2410C" />
        </svg>

        <div className="nairobi-map-overlay">
          <div>
            <span className="map-badge">Kilimani · Nairobi</span>
            <h4>Nuru Studio</h4>
            <p>Off Ngong Road, available across Kenya</p>
          </div>
          <a
            className="btn btn-outline map-btn"
            href="https://maps.google.com/?q=Kilimani,Nairobi,Kenya"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Maps ↗
          </a>
        </div>
      </div>
    </article>
  );
}
