import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { href: '#services', label: 'Þjónusta' },
  { href: '#about', label: 'Um mig' },
  { href: '#contact', label: 'Samband' },
] as const;

const SCROLLED_THRESHOLD_PX = 20;
const MOBILE_MENU_ID = 'mobile-menu';

const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 rounded';
const NAV_LINK = `text-sm tracking-wide uppercase text-stone-600 hover:text-stone-900 transition-colors ${FOCUS_RING}`;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        isScrolled || isMenuOpen
          ? 'bg-stone-50/95 backdrop-blur-sm border-stone-300/50'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-5">
        <nav aria-label="Aðalvalmynd" className="flex justify-between items-center max-w-5xl mx-auto">
          <a
            href="#top"
            onClick={closeMenu}
            className={FOCUS_RING}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="text-2xl tracking-tight text-stone-900">Iðunn</span>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`${NAV_LINK} px-2 py-1`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`md:hidden p-2 text-stone-700 hover:text-stone-900 transition-colors ${FOCUS_RING}`}
            aria-label={isMenuOpen ? 'Loka valmynd' : 'Opna valmynd'}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div id={MOBILE_MENU_ID} className="md:hidden mt-4 py-6 border-t border-stone-200">
            <ul className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu} className={`block py-2 px-2 ${NAV_LINK}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
