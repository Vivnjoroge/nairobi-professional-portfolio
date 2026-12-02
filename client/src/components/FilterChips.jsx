export default function FilterChips({ categories, value, onChange }) {
  return (
    <div className="chips" role="group" aria-label="Filter projects">
      {categories.map((c) => (
        <button
          key={c}
          className={`chip ${value === c ? 'active' : ''}`}
          aria-pressed={value === c}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
