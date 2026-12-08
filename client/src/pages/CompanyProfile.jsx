import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BadgeCheck } from 'lucide-react';
import { api, BASE } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { JobCard } from '../components/JobCard.jsx';
import { ResponseRate } from '../components/ResponseRate.jsx';

export function CompanyProfile() {
  const { id } = useParams();
  const [c, setC] = useState();
  useEffect(() => {
    api('/companies/' + id)
      .then(setC)
      .catch((e) => toast.error(e.message));
  }, [id]);
  if (!c) return <LoadingSpinner />;
  return (
    <div className="page">
      {c.cover_path && <img className="cover" alt="" src={BASE + '/' + c.cover_path} />}
      <div className="row" style={{ justifyContent: 'flex-start' }}>
        {c.logo_path && <img className="logo" alt="" src={BASE + '/' + c.logo_path} />}
        <h1>
          {c.name} {c.verified && <BadgeCheck className="ok" />}
        </h1>
      </div>
      <p>
        {c.location}{' '}
        {c.website && (
          <a href={c.website} rel="noreferrer" target="_blank">
            {c.website}
          </a>
        )}
      </p>
      <p className="pre">{c.description}</p>
      <ResponseRate rate={c.response_rate} />
      <h2>Open jobs</h2>
      {!c.jobs.length ? (
        <EmptyState text="No open jobs right now." />
      ) : (
        <div className="grid">
          {c.jobs.map((j) => (
            <JobCard key={j.id} j={j} />
          ))}
        </div>
      )}
    </div>
  );
}
