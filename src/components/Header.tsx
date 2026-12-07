import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, ChevronDown, MessageCircle, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

export const Header: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setStudyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setStudyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13.5px] font-medium transition-colors whitespace-nowrap px-1 py-1 border-b-2 ${
      isActive
        ? 'text-[#1A5653] border-[#1A5653]'
        : 'text-[#4B5854] border-transparent hover:text-[#1A5653]'
    }`;

  const isStudyActive = ['/learn', '/quiz', '/references'].includes(location.pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3DD] bg-[#F9F6EE]/95 backdrop-blur-sm">
      <div className="h-1 w-full bg-gradient-to-r from-[#1A5653] via-[#4E7A5B] to-[#C87A28]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#BBD6C3] bg-[#E8F2EB] text-[#1A5653] transition-colors group-hover:bg-[#1A5653] group-hover:text-[#F9F6EE]">
              <Leaf className="h-4.5 w-4.5" strokeWidth={1.75} />
            </span>
            <div className="leading-tight">
              <span className="block font-editorial text-lg sm:text-xl font-bold tracking-wide text-[#222B29]">
                {t(uiTranslations.brand.title)}
              </span>
              <span className="hidden sm:block text-[10.5px] tracking-[0.08em] uppercase text-[#6B7873]">
                {t(uiTranslations.brand.subtitle)}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              {t(uiTranslations.nav.home)}
            </NavLink>
            <NavLink to="/conditions" className={navLinkClass}>
              {t(uiTranslations.nav.conditions)}
            </NavLink>
            <NavLink to="/combinations" className={navLinkClass}>
              {t(uiTranslations.nav.combinations)}
            </NavLink>
            <NavLink to="/compare" className={navLinkClass}>
              {t(uiTranslations.nav.compare)}
            </NavLink>
            <NavLink to="/meal-planner" className={navLinkClass}>
              {t(uiTranslations.nav.mealPlanner)}
            </NavLink>

            {/* Study & Tools Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setStudyOpen((o) => !o)}
                className={`inline-flex items-center gap-1 text-[13.5px] font-medium px-1 py-1 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isStudyActive
                    ? 'text-[#1A5653] border-[#1A5653]'
                    : 'text-[#4B5854] border-transparent hover:text-[#1A5653]'
                }`}
                aria-expanded={studyOpen}
              >
                <span>{t(uiTranslations.nav.studyResources)}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${studyOpen ? 'rotate-180' : ''}`} />
              </button>

              {studyOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-lg border border-[#DCE3DD] bg-[#FFFFFF] p-1.5 shadow-lg">
                  <NavLink
                    to="/learn"
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive ? 'bg-[#E8F2EB] text-[#1A5653] font-medium' : 'text-[#222B29] hover:bg-[#E8F2EB]'
                      }`
                    }
                  >
                    {t(uiTranslations.nav.learn)}
                  </NavLink>
                  <NavLink
                    to="/quiz"
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive ? 'bg-[#E8F2EB] text-[#1A5653] font-medium' : 'text-[#222B29] hover:bg-[#E8F2EB]'
                      }`
                    }
                  >
                    {t(uiTranslations.nav.quiz)}
                  </NavLink>
                  <NavLink
                    to="/references"
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive ? 'bg-[#E8F2EB] text-[#1A5653] font-medium' : 'text-[#222B29] hover:bg-[#E8F2EB]'
                      }`
                    }
                  >
                    {t(uiTranslations.nav.references)}
                  </NavLink>
                </div>
              )}
            </div>
          </nav>

          {/* Actions: Ask Ayurveda + Language Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3DD] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-semibold text-[#222B29] hover:border-[#1A5653] transition-colors cursor-pointer"
              aria-label="Toggle language between English and Hindi"
            >
              <Globe className="w-3.5 h-3.5 text-[#1A5653]" />
              <span className={lang === 'en' ? 'text-[#1A5653] underline underline-offset-4' : 'text-[#6B7873]'}>
                EN
              </span>
              <span className="text-[#CFC6B5]">/</span>
              <span className={lang === 'hi' ? 'text-[#1A5653] underline underline-offset-4' : 'text-[#6B7873]'}>
                हिन्दी
              </span>
            </button>

            <Link
              to="/ask"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#1A5653] px-3.5 py-2 text-xs font-medium text-[#F9F6EE] hover:bg-[#13413F] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t(uiTranslations.nav.ask)}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden rounded-md border border-[#DCE3DD] bg-[#FFFFFF] p-2 text-[#222B29] hover:bg-[#E8F2EB] cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE3DD] bg-[#F9F6EE] px-4 py-4 space-y-1">
          {[
            { to: '/', label: t(uiTranslations.nav.home), end: true },
            { to: '/conditions', label: t(uiTranslations.nav.conditions) },
            { to: '/combinations', label: t(uiTranslations.nav.combinations) },
            { to: '/compare', label: t(uiTranslations.nav.compare) },
            { to: '/meal-planner', label: t(uiTranslations.nav.mealPlanner) },
            { to: '/ask', label: t(uiTranslations.nav.ask) },
            { to: '/learn', label: t(uiTranslations.nav.learn) },
            { to: '/quiz', label: t(uiTranslations.nav.quiz) },
            { to: '/references', label: t(uiTranslations.nav.references) },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#E8F2EB] text-[#1A5653]' : 'text-[#222B29] hover:bg-[#E8F2EB]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
