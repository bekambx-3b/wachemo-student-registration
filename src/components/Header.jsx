
export default function Header({ theme, onThemeChange }) {
  const isBrown = theme === 'brown'

  return (
    <header className="flex items-center justify-between border-b border-white/10 py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c69b68]/40 bg-[#c69b68]/10 text-lg font-bold text-[#d7aa77]">
          W
        </div>

        <div>
          <h1 className="text-sm font-bold tracking-wide">
            WACHEMO UNIVERSITY
          </h1>
          <p className="mt-1 text-[10px] tracking-[0.2em] text-[#b49c84]">
            STUDENT PORTAL
          </p>
        </div>
      </div>

      <button
        onClick={onThemeChange}
        className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs transition hover:border-[#c69b68] hover:text-[#d7aa77]"
        aria-label="Toggle background theme"
      >
        <span className="text-base">
          {isBrown ? '◐' : '◑'}
        </span>
        <span className="hidden sm:inline">
          {isBrown ? 'Espresso' : 'Charcoal'}
        </span>
      </button>
    </header>
  )
}
