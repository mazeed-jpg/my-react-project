import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BadgeCheck } from 'lucide-react';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';

export function Companies() {
  const [c, setC] = useState();
  useEffect(() => {
    api('/companies')
      .then(setC)
      .catch((e) => toast.error(e.message));
  }, []);
  if (!c) return <LoadingSpinner />;
  return (
    <div className="page">
      <h1>Companies</h1>
      {!c.length ? (
        <EmptyState text="No companies yet." />
      ) : (
        <div className="grid">
          {c.map((x) => (
            <Link key={x.id} to={'/companies/' + x.id} className="card job">
              <h3>
                {x.name} {x.verified && <BadgeCheck size={16} className="ok" />}
              </h3>
              <small>{x.location || '—'}</small>
              <p>{x.open_jobs} open jobs</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
