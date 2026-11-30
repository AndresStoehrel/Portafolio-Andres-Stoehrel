import React, { useCallback, useEffect, useState } from 'react';

interface HeaderProps {
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  currentView: 'home' | 'case-study';
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const navLinkClass =
  'type-kicker text-ink/80 hover:text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:text-ink cursor-pointer';

export const Header: React.FC<HeaderProps> = ({
  onGoHome,
  onNavigateSection,
  currentView,
  theme,
  onToggleTheme,
}) => {
  const isDark = theme === 'dark';
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateSection = useCallback(
    (sectionId: string) => {
      onNavigateSection(sectionId);
      setMenuOpen(false);
    },
    [onNavigateSection],
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-canvas text-ink">
      <div
        className="mx-auto"
        style={{ paddingInline: 'var(--content-inset)' }}
      >
        <div className="h-12 md:h-14 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onGoHome}
            className="font-medium text-base md:text-lg tracking-tight whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-150 cursor-pointer"
            title="Ir al inicio"
          >
            AS / Portafolio
          </button>

          <nav className="hidden md:flex items-center gap-4 md:gap-8 shrink-0" aria-label="Principal">
            {/* Toggle tema: oculto; quitar `hidden` para volver a mostrar Light/Dark */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Activar light mode' : 'Activar dark mode'}
              className={`${navLinkClass} hidden items-center gap-2`}
            >
              <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
              <span className="flex w-7 h-3.5 border border-current p-px" aria-hidden="true">
                <span className={`block w-2.5 h-full bg-current ${isDark ? 'ml-auto' : ''}`} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('work')}
              className={`${navLinkClass} ${currentView === 'home' ? 'text-ink font-medium' : ''}`}
            >
              Proyectos
            </button>

            <button type="button" onClick={() => onNavigateSection('about')} className={navLinkClass}>
              Sobre mí
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="type-kicker text-ink font-medium hover:text-accent transition-colors duration-150 focus-visible:outline-none cursor-pointer"
            >
              Contacto
            </button>
          </nav>

          <button
            type="button"
            className="md:hidden flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] cursor-pointer"
            aria-expanded={menuOpen}
            aria-controls="header-mobile-nav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="block h-px w-6 bg-ink" aria-hidden="true" />
            <span className="block h-px w-6 bg-ink" aria-hidden="true" />
            <span className="block h-px w-6 bg-ink" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-ink" aria-hidden="true" />
      </div>
      {menuOpen ? (
        <div className="md:hidden fixed inset-0 z-[60] flex">
          <button
            type="button"
            className="h-full w-1/2 cursor-pointer border-0 bg-ink/50 p-0"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="header-mobile-nav"
            aria-label="Principal"
            className="flex h-full w-1/2 flex-col bg-canvas text-ink"
          >
            <div className="flex justify-end px-4 pt-4">
              <button
                type="button"
                className="flex h-11 w-11 cursor-pointer items-center justify-center text-2xl leading-none"
                aria-label="Cerrar menú"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>
            <ul className="m-0 flex list-none flex-col gap-6 px-5 pt-6">
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection('work')}
                  className="cursor-pointer text-left font-sans text-[clamp(1.35rem,5.5vw,1.75rem)] font-medium uppercase tracking-tight"
                >
                  Proyectos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection('about')}
                  className="cursor-pointer text-left font-sans text-[clamp(1.35rem,5.5vw,1.75rem)] font-medium uppercase tracking-tight"
                >
                  Sobre mí
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSection('contact')}
                  className="cursor-pointer text-left font-sans text-[clamp(1.35rem,5.5vw,1.75rem)] font-medium uppercase tracking-tight"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
};
