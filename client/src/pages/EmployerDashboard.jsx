import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Phone, Mail, Download } from 'lucide-react';
import { api, downloadCv } from '../services/api.js';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';

export function EmployerDashboard() {
  const [jobs, setJobs] = useState();
  const [apps, setApps] = useState();
  const load = () => {
    api('/employer/jobs')
      .then(setJobs)
      .catch((e) => toast.error(e.message));
    api('/applications/employer')
      .then(setApps)
      .catch((e) => toast.error(e.message));
  };
  useEffect(load, []);
  const setStatus = (id, status) =>
    api('/applications/' + id, { method: 'PATCH', body: { status } })
      .then(() => {
        toast.success('Status updated');
        load();
      })
      .catch((e) => toast.error(e.message));
  const jobStatus = (id, status) =>
    api('/jobs/' + id, { method: 'PATCH', body: { status } })
      .then(() => {
        toast.success('Job updated');
        load();
      })
      .catch((e) => toast.error(e.message));
  const del = (id) =>
    confirm('Delete this job and its applications?') &&
    api('/jobs/' + id, { method: 'DELETE' }).then(() => {
      toast.success('Job deleted');
      load();
    });
  if (!jobs || !apps) return <LoadingSpinner />;
  const [sk, setSk] = useState('');
  const note = (id, v) =>
    api('/applications/' + id, { method: 'PATCH', body: { employer_notes: v } })
      .then(() => toast.success('Note saved'))
      .catch((e) => toast.error(e.message));
  const c = (s) => apps.filter((a) => a.status === s).length;
  return (
    <div className="page">
      <div className="row">
        <h1>Employer dashboard</h1>
        <Link className="btn" to="/employer/new">
          Post a job
        </Link>
      </div>
      <div className="stats">
        <div className="card">
          <b>{jobs.length}</b>Listings
        </div>
        <div className="card">
          <b>{jobs.filter((j) => j.status === 'active').length}</b>Active
        </div>
        <div className="card">
          <b>{apps.length}</b>Applicants
        </div>
        <div className="card">
          <b>{c('shortlisted')}</b>Shortlisted
        </div>
        <div className="card">
          <b>{c('accepted')}</b>Accepted
        </div>
      </div>
      <h2>Applicants per job</h2>
      <div className="card" style={{ height: 220 }}>
        <ResponsiveContainer>
          <BarChart
            data={jobs.map((j) => ({ name: j.title.slice(0, 14), applicants: j.applicants }))}
          >
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="applicants" fill="#1b4f9c" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <h2>Your jobs</h2>
      {!jobs.length ? (
        <EmptyState text="No jobs yet. Post your first vacancy." />
      ) : (
        jobs.map((j) => (
          <div className="card row" key={j.id}>
            <span>
              <b>{j.title}</b> <span className="badge">{j.status}</span> · {j.applicants} applicants
            </span>
            <span className="row">
              {j.status === 'active' && (
                <button className="btn ghost" onClick={() => jobStatus(j.id, 'paused')}>
                  Pause
                </button>
              )}
              {j.status === 'paused' && (
                <button className="btn ghost" onClick={() => jobStatus(j.id, 'pending')}>
                  Resubmit
                </button>
              )}
              {j.status === 'active' && (
                <button className="btn ghost" onClick={() => jobStatus(j.id, 'filled')}>
                  Mark filled
                </button>
              )}
              <Link className="btn ghost" to={`/employer/jobs/${j.id}/edit`}>
                Edit
              </Link>
              {j.status === 'draft' && (
                <button className="btn ghost" onClick={() => jobStatus(j.id, 'pending')}>
                  Publish
                </button>
              )}
              <button className="btn ghost" onClick={() => del(j.id)}>
                Delete
              </button>
            </span>
          </div>
        ))
      )}
      <h2>Applicants</h2>
      <input
        aria-label="Filter by skill"
        placeholder="Filter by skill"
        value={sk}
        onChange={(e) => setSk(e.target.value)}
      />
      {!apps.length ? (
        <EmptyState text="No applications yet." />
      ) : (
        apps
          .filter((a) => !sk || (a.skills || []).join(' ').toLowerCase().includes(sk.toLowerCase()))
          .map((a) => (
            <div className="card" key={a.id}>
              <h3>
                {a.full_name} <small>for {a.title}</small>
              </h3>
              <p>
                {a.headline} {(a.skills || []).join(', ')}
              </p>
              <p>
                <span className={'badge ' + a.status}>{a.status.replace('_', ' ')}</span>
              </p>
              {a.status === 'accepted' && (
                <p className="reveal">
                  <a href={'mailto:' + a.email}>
                    <Mail size={14} /> {a.email}
                  </a>{' '}
                  {a.phone && (
                    <a href={'tel:' + a.phone}>
                      <Phone size={14} /> {a.phone}
                    </a>
                  )}
                </p>
              )}
              <textarea
                aria-label="Private note"
                rows="2"
                placeholder="Private recruitment note"
                defaultValue={a.employer_notes || ''}
                onBlur={(e) => note(a.id, e.target.value)}
              />
              <div className="row">
                <button
                  className="btn ghost"
                  onClick={() => downloadCv(a.id).catch((e) => toast.error(e.message))}
                >
                  <Download size={14} /> CV
                </button>
                {['under_review', 'shortlisted', 'accepted', 'rejected']
                  .filter((s) => s !== a.status)
                  .map((s) => (
                    <button key={s} className="btn ghost" onClick={() => setStatus(a.id, s)}>
                      {s.replace('_', ' ')}
                    </button>
                  ))}
              </div>
            </div>
          ))
      )}
    </div>
  );
}
