import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Bookmark } from 'lucide-react';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { JobCard } from '../components/JobCard.jsx';

export function SavedJobs() {
  const [j, setJ] = useState();
  useEffect(() => {
    api('/saved')
      .then(setJ)
      .catch((e) => toast.error(e.message));
  }, []);
  if (!j) return <LoadingSpinner />;
  return (
    <div className="page">
      <h1>Saved jobs</h1>
      {!j.length ? (
        <EmptyState text="No saved jobs yet. Tap Save job on any listing." />
      ) : (
        <div className="grid">
          {j.map((x) => (
            <div key={x.id}>
              <JobCard j={x} />
              <button
                className="btn ghost"
                onClick={() =>
                  api('/saved/' + x.id, { method: 'DELETE' }).then(() =>
                    setJ(j.filter((y) => y.id !== x.id)),
                  )
                }
              >
                <Bookmark size={14} />
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
