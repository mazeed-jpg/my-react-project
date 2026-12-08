import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Phone, Mail } from 'lucide-react';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { Recommended } from '../components/Recommended.jsx';

export function SeekerDashboard() {
  const [a, setA] = useState();
  useEffect(() => {
    api('/applications/mine')
      .then(setA)
      .catch((e) => toast.error(e.message));
  }, []);
  const withdraw = (id) =>
    api(`/applications/${id}/withdraw`, { method: 'POST' })
      .then(() => {
        toast.success('Application withdrawn');
        setA(a.map((x) => (x.id === id ? { ...x, status: 'withdrawn' } : x)));
      })
      .catch((e) => toast.error(e.message));
  if (!a) return <LoadingSpinner />;
  return (
    <div className="page">
      <h1>Welcome back</h1>
      <div className="stats">
        <div className="card">
          <b>{a.length}</b>Applications
        </div>
        <div className="card">
          <b>{a.filter((x) => ['submitted', 'under_review'].includes(x.status)).length}</b>Pending
        </div>
        <div className="card">
          <b>{a.filter((x) => x.status === 'shortlisted').length}</b>Shortlisted
        </div>
        <div className="card">
          <b>{a.filter((x) => x.status === 'accepted').length}</b>Accepted
        </div>
      </div>
      <Link to="/profile">Complete your profile</Link> · <Link to="/saved">Saved jobs</Link>
      <Recommended />
      <h2>My applications</h2>
      {!a.length ? (
        <EmptyState text="You haven't applied yet. Find a job to get started." />
      ) : (
        a.map((x) => (
          <div className="card" key={x.id}>
            <h3>{x.title}</h3>
            <p>
              {x.company_name} ·{' '}
              <span className={'badge ' + x.status}>{x.status.replace('_', ' ')}</span>
            </p>
            {x.status === 'accepted' && (
              <p className="reveal">
                Employer contact:{' '}
                <a href={'mailto:' + x.employer_email}>
                  <Mail size={14} /> {x.employer_email}
                </a>{' '}
                {x.employer_phone && (
                  <a href={'tel:' + x.employer_phone}>
                    <Phone size={14} /> {x.employer_phone}
                  </a>
                )}
              </p>
            )}
            {['submitted', 'under_review', 'shortlisted'].includes(x.status) && (
              <button className="btn ghost" onClick={() => withdraw(x.id)}>
                Withdraw
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
