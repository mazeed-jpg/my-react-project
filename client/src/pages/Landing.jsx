import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  FileCheck2,
  UserCheck,
  Building2,
  Code2,
  Palette,
  Megaphone,
  Landmark,
  Stethoscope,
  GraduationCap,
  Wrench,
  Headset,
} from 'lucide-react';
import { ComingSoon } from '../components/ComingSoon.jsx';
const cats = [
  ['Technology', Code2],
  ['Design', Palette],
  ['Marketing', Megaphone],
  ['Finance', Landmark],
  ['Healthcare', Stethoscope],
  ['Education', GraduationCap],
  ['Engineering', Wrench],
  ['Customer Service', Headset],
];
const steps = [
  [
    'Employers post',
    'Verified companies publish vacancies with clear salary ranges and deadlines.',
  ],
  ['Candidates apply', 'Apply once per role with a CV and an optional cover letter.'],
  ['Employers review', 'Shortlist, add private notes, then accept or reject.'],
  [
    'Contacts unlock',
    'On acceptance, both sides see each other’s email and phone. No chat, no inbox.',
  ],
];
export default function Landing() {
  const n = useNavigate();
  const [q, setQ] = useState('');
  const [loc, setLoc] = useState('');
  return (
    <>
      <section className="hero2">
        <div className="hero2-in">
          <h1>Hire and get hired with confidence.</h1>
          <p>
            JOBIFY connects verified employers with qualified candidates across Nigeria, and shares
            contact details only when a hiring decision is made.
          </p>
          <form
            className="searchbar hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              n(`/jobs?q=${encodeURIComponent(q)}`);
            }}
          >
            <input
              aria-label="Job title, company or skill"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Job title, company or skill"
            />
            <input
              aria-label="Location"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              placeholder="Location"
            />
            <button className="btn light">
              <Search size={16} />
              Search jobs
            </button>
          </form>
          <div className="trust">
            <span>
              <ShieldCheck size={16} />
              Verified companies
            </span>
            <span>
              <FileCheck2 size={16} />
              Admin-approved listings
            </span>
            <span>
              <UserCheck size={16} />
              Private until accepted
            </span>
          </div>
        </div>
      </section>
      <section className="band">
        <h2>Browse by category</h2>
        <div className="cats">
          {cats.map(([c, I]) => (
            <Link key={c} to={`/jobs?q=${encodeURIComponent(c)}`} className="cat">
              <I size={20} />
              {c}
            </Link>
          ))}
        </div>
      </section>
      <section className="band alt">
        <h2>How JOBIFY works</h2>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span>{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <ComingSoon />
      <section className="band split">
        <div className="card">
          <Building2 size={22} />
          <h3>For employers</h3>
          <p>Post vacancies, track applicants and download CVs from one dashboard.</p>
          <Link className="btn" to="/register">
            Start hiring
          </Link>
        </div>
        <div className="card">
          <UserCheck size={22} />
          <h3>For job seekers</h3>
          <p>Search by title, company, skill or location and track every application.</p>
          <Link className="btn" to="/register">
            Create your profile
          </Link>
        </div>
      </section>
    </>
  );
}
