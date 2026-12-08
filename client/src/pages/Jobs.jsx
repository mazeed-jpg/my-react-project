import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search, BadgeCheck } from 'lucide-react';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { RecentlyViewed } from '../components/RecentlyViewed.jsx';
import { money } from '../utils/money.js';

export function Jobs() {
  const [sp] = useSearchParams();
  const [f, setF] = useState({ q: sp.get('q') || '', location: '', mode: '', sort: 'new' });
  const [jobs, setJobs] = useState(null);
  const load = () => {
    setJobs(null);
    api('/jobs?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v)))
      .then(setJobs)
      .catch((e) => {
        toast.error(e.message);
        setJobs([]);
      });
  };
  useEffect(load, [f.mode, f.sort]);
  return (
    <div className="page">
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <input
          aria-label="Search"
          placeholder="Title, company or skill"
          value={f.q}
          onChange={(e) => setF({ ...f, q: e.target.value })}
        />
        <input
          aria-label="Location"
          placeholder="Location"
          value={f.location}
          onChange={(e) => setF({ ...f, location: e.target.value })}
        />
        <select
          aria-label="Work mode"
          value={f.mode}
          onChange={(e) => setF({ ...f, mode: e.target.value })}
        >
          <option value="">Any mode</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
          <option value="onsite">On-site</option>
        </select>
        <select
          aria-label="Sort"
          value={f.sort}
          onChange={(e) => setF({ ...f, sort: e.target.value })}
        >
          <option value="new">Newest</option>
          <option value="salary">Highest salary</option>
          <option value="deadline">Closing soon</option>
        </select>
        <button className="btn">Search</button>
      </form>
      {!jobs ? (
        <LoadingSpinner />
      ) : !jobs.length ? (
        <EmptyState text="No jobs match these filters. Try a broader search." />
      ) : (
        <div className="grid">
          {jobs.map((j) => (
            <Link key={j.id} to={'/jobs/' + j.id} className="card job">
              <h3>{j.title}</h3>
              <p>
                {j.company_name} {j.verified && <BadgeCheck size={14} className="ok" />}
              </p>
              <small>
                {j.location || 'Location open'} · {j.work_mode || '—'}
              </small>
              <strong>{money(j)}</strong>
            </Link>
          ))}
        </div>
      )}
      <RecentlyViewed />
    </div>
  );
}
