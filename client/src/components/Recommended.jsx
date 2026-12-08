import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { JobCard } from './JobCard.jsx';

export function Recommended() {
  const [r, setR] = useState([]);
  useEffect(() => {
    api('/recommended')
      .then(setR)
      .catch(() => {});
  }, []);
  return r.length ? (
    <>
      <h2>Recommended for you</h2>
      <div className="grid">
        {r.map((j) => (
          <JobCard key={j.id} j={j} />
        ))}
      </div>
    </>
  ) : null;
}
