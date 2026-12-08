import { Link } from "react-router-dom";
import "../css/Footer.css";

// Replace these with your real accounts and email before launch.
const EMAIL = "hello@jobify.example";
const SOCIALS = [
  { name: "X (Twitter)", url: "https://x.com" },
  { name: "LinkedIn", url: "https://www.linkedin.com" },
  { name: "Facebook", url: "https://www.facebook.com" },
  { name: "Instagram", url: "https://www.instagram.com" },
];

const ICONS = {
  "X (Twitter)": <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />,
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  Instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
};

function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">jobify<span>.</span></Link>
          <p>Find work. Get connected.</p>
          <p className="muted">No in-app chat. Connect directly after approval.</p>
          <a className="footer-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Find work">
          <h4>Find work</h4>
          <Link to="/jobs">Find jobs</Link>
          <Link to="/services">Find services</Link>
        </nav>

        <nav aria-label="Hire">
          <h4>Hire</h4>
          <Link to="/post">Post an opportunity</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        <nav aria-label="Account">
          <h4>Account</h4>
          <Link to="/profile">Your profile</Link>
          <Link to="/dashboard">Requests</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} jobify. All rights reserved. Built by Mazeed.</small>
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ↑ Back to top
        </button>
      </div>
    </footer>
  );
}
