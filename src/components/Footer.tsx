import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import logo from '../assets/logo.svg';
import './Footer.css';

export default function Footer() {
  const { locale, t } = useLocale();
  const prefix = `/${locale}`;

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand column */}
          <div>
            <div className="footer-brand">
              <img src={logo} alt="" />
              <span className="footer-brand-name">{t('clinic_name')}</span>
            </div>
            <p className="footer-desc">{t('clinic_tagline')}</p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer-heading">{t('footer_quick_links')}</h4>
            <ul className="footer-links">
              <li><Link to={prefix}>{t('nav_home')}</Link></li>
              <li><Link to={`${prefix}/services`}>{t('nav_services')}</Link></li>
              <li><Link to={`${prefix}/articles`}>{t('nav_articles')}</Link></li>
              <li><Link to={`${prefix}/cases`}>{t('nav_cases')}</Link></li>
              <li><Link to={`${prefix}/book`}>{t('nav_book')}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="footer-heading">{t('footer_about')}</h4>
            <ul className="footer-links">
              <li><Link to={`${prefix}/about`}>{t('footer_about')}</Link></li>
              <li><Link to={`${prefix}/privacy`}>{t('footer_privacy')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">{t('footer_contact')}</h4>
            <div className="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+20 2 1234 5678</span>
            </div>
            <div className="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>info@drkaledanabil.com</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t('footer_rights')}</p>
        </div>
      </div>
    </footer>
  );
}
