import { Link } from 'react-router-dom';
import { money } from '../utils/money.js';

export const JobCard = ({ j }) => (
  <Link to={'/jobs/' + j.id} className="card job">
    <h3>
      {j.title}
      {j.featured && <span className="badge shortlisted"> Featured</span>}
    </h3>
    <p>{j.company_name}</p>
    <small>
      {j.location || 'Location open'} · {j.work_mode || '—'}
    </small>
    <strong>{money(j)}</strong>
  </Link>
);
