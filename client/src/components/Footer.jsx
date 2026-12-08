import { Link } from 'react-router-dom';
import { Briefcase, Mail, ArrowUp, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import { SITE } from '../utils/siteConfig.js';

const ICONS = { twitter: Twitter, linkedin: Linkedin, facebook: Facebook, instagram: Instagram };

export const Footer = () => (
  <footer className="footer">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link to="/" className="footer-logo">
          <Briefcase size={20} /> JOBIFY
        </Link>
        <p>Post. Discover. Apply. Review. Accept. Connect.</p>
        <p>Contact details are shared only after an employer accepts a candidate.</p>
        <a className="footer-mail" href={`mailto:${SITE.email}`}>
          <Mail size={16} /> {SITE.email}
        </a>
        <div className="socials">
          {SITE.socials.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
      <nav aria-label="For job seekers">
        <h4>Job seekers</h4>
        <Link to="/jobs">Find jobs</Link>
        <Link to="/companies">Companies</Link>
        <Link to="/register">Create account</Link>
        <Link to="/login">Log in</Link>
      </nav>
      <nav aria-label="For employers">
        <h4>Employers</h4>
        <Link to="/register">Start hiring</Link>
        <Link to="/login">Employer log in</Link>
        <Link to="/employer/company">Company profile</Link>
      </nav>
      <nav aria-label="Company">
        <h4>JOBIFY</h4>
        <Link to="/about">About us</Link>
        <Link to="/contact">Contact us</Link>
        <Link to="/privacy">Privacy policy</Link>
        <Link to="/terms">Terms and conditions</Link>
      </nav>
    </div>
    <div className="footer-bottom">
      <small>© 2026 JOBIFY. All rights reserved. Built by Mazeed.</small>
      <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <ArrowUp size={14} /> Back to top
      </button>
    </div>
  </footer>
);
