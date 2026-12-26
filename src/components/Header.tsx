import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { DogTrioLogo } from './DogTrioLogo';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useLockBodyScroll(isMobileMenuOpen);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleBookingCta = () => {
    setIsMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? 'border-b border-[#182631]/10 bg-[#F8F5EF]/95 backdrop-blur-md'
            : 'border-b border-[#182631]/8 bg-[#F8F5EF]'
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[74px] lg:gap-8 lg:px-12">
          {/* Zone 1: Logo & single-line wordmark */}
          <a
            href="#pradzia"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-[#B99B69]"
            aria-label="Dog Trio – į pradžią"
          >
            <span className="hidden sm:inline-flex">
              <DogTrioLogo variant="horizontal" theme="dark" />
            </span>
            <span className="inline-flex sm:hidden">
              <DogTrioLogo variant="compact" theme="dark" />
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Pagrindinė navigacija"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {BUSINESS.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap shrink-0 py-1 text-[0.875rem] font-medium text-[#182631]/80 transition-colors duration-200 hover:text-[#182631] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#B99B69] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action / mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookingCta}
              className="hidden h-10 cursor-pointer items-center justify-center whitespace-nowrap shrink-0 bg-[#182631] px-5 text-[0.8125rem] font-medium tracking-[0.02em] text-[#F8F5EF] transition-colors duration-200 hover:bg-[#243644] lg:inline-flex"
            >
              Registruotis vizitui
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#182631]/15 text-[#182631] transition-colors hover:bg-[#E7DCCB]/40 lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilioji navigacija"
          className="fixed inset-0 z-50 flex flex-col bg-[#182631] text-[#F8F5EF] lg:hidden"
        >
          <div className="flex h-[64px] items-center justify-between border-b border-[#E7DCCB]/15 px-5 sm:px-8">
            <a
              href="#pradzia"
              onClick={handleNavClick}
              aria-label="Dog Trio – į pradžią"
            >
              <DogTrioLogo variant="compact" theme="light" />
            </a>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Uždaryti meniu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E7DCCB]/25 text-[#F8F5EF] transition-colors hover:bg-[#F8F5EF]/10"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 px-6 py-8">
            {BUSINESS.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="border-b border-[#E7DCCB]/12 py-4 font-serif text-[2rem] font-normal leading-tight text-[#F8F5EF] transition-colors hover:text-[#B99B69]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-[#E7DCCB]/15 px-6 py-6">
            <button
              type="button"
              onClick={handleBookingCta}
              className="mb-4 flex h-12 w-full cursor-pointer items-center justify-center bg-[#B99B69] text-[0.9375rem] font-semibold text-[#182631] transition-colors hover:bg-[#c6a979]"
            >
              Registruotis vizitui
            </button>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#E7DCCB]/80">
              <a href={BUSINESS.phone.href} className="tabular-nums underline-offset-4 hover:underline">
                {BUSINESS.phone.display}
              </a>
              <span>{BUSINESS.address.short}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
