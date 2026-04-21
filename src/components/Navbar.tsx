import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../assets/logo.svg';
import './Navbar.css';

export default function Navbar() {
  const { locale, t } = useLocale();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const prefix = `/${locale}`;

  const isActive = (path: string) =>
    location.pathname === path || location.pathname === path + '/'
      ? 'active'
      : '';

  const links = [
    { to: prefix, label: t('nav_home') },
    { to: `${prefix}/services`, label: t('nav_services') },
    { to: `${prefix}/articles`, label: t('nav_articles') },
    { to: `${prefix}/cases`, label: t('nav_cases') },
    { to: `${prefix}/about`, label: t('nav_about') },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to={prefix} className="navbar-brand">
            <img src={logo} alt="Dr. Khaled Nabil" />
            <span>{t('clinic_name')}</span>
          </Link>

          <ul className="navbar-links">
            {links.map(link => (
              <li key={link.to}>
                <Link to={link.to} className={isActive(link.to)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link to={`${prefix}/book`} className="btn btn-primary btn-sm navbar-cta">
              {t('nav_book')}
            </Link>

            <button
              className="hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={isActive(link.to)}
          >
            {link.label}
          </Link>
        ))}
        <Link to={`${prefix}/book`} className={isActive(`${prefix}/book`)}>
          {t('nav_book')}
        </Link>
        <div className="mobile-actions">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
