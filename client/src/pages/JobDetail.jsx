import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BadgeCheck } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { money } from '../utils/money.js';
import { ResponseRate } from '../components/ResponseRate.jsx';
import { SafetyNotice } from '../components/SafetyNotice.jsx';

export function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [j, setJ] = useState();
  const [cl, setCl] = useState('');
  const [cv, setCv] = useState();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api('/jobs/' + id)
      .then((d) => {
        setJ(d);
        try {
          const r = JSON.parse(localStorage.getItem('jobify_recent') || '[]').filter(
            (x) => x.id !== d.id,
          );
          localStorage.setItem('jobify_recent', JSON.stringify([d, ...r].slice(0, 4)));
        } catch {}
      })
      .catch((e) => toast.error(e.message));
  }, [id]);
  if (!j) return <LoadingSpinner />;
  const apply = async () => {
    const fd = new FormData();
    fd.append('cover_letter', cl);
    if (cv) fd.append('cv', cv);
    setBusy(true);
    try {
      await api(`/jobs/${id}/apply`, { method: 'POST', form: fd });
      toast.success('Application submitted');
    } catch (e) {
      toast.error(e.message);
    }
    setBusy(false);
  };
  const save = () =>
    api('/saved/' + id, { method: 'POST' })
      .then(() => toast.success('Job saved'))
      .catch((e) => toast.error(e.message));
  return (
    <div className="page narrow">
      <h1>{j.title}</h1>
      <p>
        {j.company_name} {j.verified && <BadgeCheck size={16} className="ok" />}
      </p>
      <p>
        <strong>{money(j)}</strong> · {j.location} · {j.work_mode}
      </p>
      <ResponseRate rate={j.response_rate} />
      <SafetyNotice />
      <p className="pre">{j.description}</p>
      {j.requirements && (
        <>
          <h3>Requirements</h3>
          <p className="pre">{j.requirements}</p>
        </>
      )}
      {user?.role === 'seeker' ? (
        <div className="card">
          <h3>Apply</h3>
          <textarea
            aria-label="Cover letter"
            rows="4"
            placeholder="Cover letter (optional)"
            value={cl}
            onChange={(e) => setCl(e.target.value)}
          />
          <input
            type="file"
            aria-label="CV"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setCv(e.target.files[0])}
          />
          <div className="row">
            <button className="btn" disabled={busy} onClick={apply}>
              {busy ? 'Submitting…' : 'Submit application'}
            </button>
            <button className="btn ghost" onClick={save}>
              Save job
            </button>
          </div>
        </div>
      ) : (
        !user && (
          <Link className="btn" to="/login">
            Log in to apply
          </Link>
        )
      )}
      {user && (
        <button
          className="btn ghost"
          onClick={() => {
            const reason = prompt('What is wrong with this listing?');
            if (reason)
              api(`/jobs/${id}/report`, { method: 'POST', body: { reason } })
                .then(() => toast.success('Report sent'))
                .catch((e) => toast.error(e.message));
          }}
        >
          Report this job
        </button>
      )}
    </div>
  );
}
