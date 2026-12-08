import { useEffect, useState } from 'react';
import { JobCard } from './JobCard.jsx';

export function RecentlyViewed() {
  const [r, setR] = useState([]);
  useEffect(() => {
    try {
      setR(JSON.parse(localStorage.getItem('jobify_recent') || '[]'));
    } catch {}
  }, []);
  return r.length ? (
    <>
      <h2>Recently viewed</h2>
      <div className="grid">
        {r.map((j) => (
          <JobCard key={j.id} j={j} />
        ))}
      </div>
    </>
  ) : null;
}
