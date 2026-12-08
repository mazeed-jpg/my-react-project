import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';

export default function AdminDashboard() {
  const [s, setS] = useState();
  const [p, setP] = useState();
  const [o, setO] = useState();
  const [cat, setCat] = useState('');
  const load = () => {
    api('/admin/stats')
      .then(setS)
      .catch((e) => toast.error(e.message));
    api('/admin/jobs/pending').then(setP);
    api('/admin/overview').then(setO);
  };
  useEffect(load, []);
  const act = (path, msg) =>
    api(path, { method: 'POST' })
      .then(() => {
        toast.success(msg);
        load();
      })
      .catch((e) => toast.error(e.message));
  if (!s || !p || !o) return <LoadingSpinner />;
  const R = ({ t, children }) => (
    <div className="card row">
      <span>{t}</span>
      <span className="row">{children}</span>
    </div>
  );
  return (
    <div className="page">
      <h1>AdminDashboard dashboard</h1>
      <div className="stats">
        {Object.entries(s).map(([k, v]) => (
          <div className="card" key={k}>
            <b>{v}</b>
            {k.replace('_', ' ')}
          </div>
        ))}
        <div className="card">
          <b>{o.verifications.length}</b>pending verifications
        </div>
        <div className="card">
          <b>{o.reports.length}</b>open reports
        </div>
      </div>
      <h2>Activity, last 7 days</h2>
      <div className="card" style={{ height: 260 }}>
        <ResponsiveContainer>
          <BarChart data={o.daily}>
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="applications" fill="#1b4f9c" />
            <Bar dataKey="jobs" fill="#7a8ca8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <h2>Jobs awaiting approval</h2>
      {!p.length ? (
        <EmptyState text="No jobs waiting for review." />
      ) : (
        p.map((j) => (
          <R key={j.id} t={j.title + ' · ' + j.company_name}>
            <button
              className="btn"
              onClick={() => act(`/admin/jobs/${j.id}/approve`, 'Job approved')}
            >
              Approve
            </button>
            <button
              className="btn ghost"
              onClick={() => act(`/admin/jobs/${j.id}/remove`, 'Job removed')}
            >
              Remove
            </button>
          </R>
        ))
      )}
      <h2>Company verifications</h2>
      {!o.verifications.length ? (
        <EmptyState text="No pending verifications." />
      ) : (
        o.verifications.map((v) => (
          <R key={v.id} t={`${v.name} · ${v.reg_number}`}>
            <button
              className="btn"
              onClick={() => act(`/admin/verifications/${v.id}/approve`, 'Company verified')}
            >
              Verify
            </button>
            <button
              className="btn ghost"
              onClick={() => act(`/admin/verifications/${v.id}/reject`, 'Rejected')}
            >
              Reject
            </button>
          </R>
        ))
      )}
      <h2>Reported listings</h2>
      {!o.reports.length ? (
        <EmptyState text="No open reports." />
      ) : (
        o.reports.map((r) => (
          <R key={r.id} t={`${r.title}: ${r.reason}`}>
            <button
              className="btn"
              onClick={() => act(`/admin/reports/${r.id}/remove`, 'Job removed')}
            >
              Remove job
            </button>
            <button
              className="btn ghost"
              onClick={() => act(`/admin/reports/${r.id}/dismiss`, 'Report dismissed')}
            >
              Dismiss
            </button>
          </R>
        ))
      )}
      <h2>Featured jobs</h2>
      {o.active.map((j) => (
        <R key={j.id} t={j.title}>
          <button
            className="btn ghost"
            onClick={() =>
              act(`/admin/feature/${j.id}`, j.featured ? 'Removed from featured' : 'Featured')
            }
          >
            {j.featured ? 'Unfeature' : 'Feature'}
          </button>
        </R>
      ))}
      <h2>Users</h2>
      {o.users.map((u) => (
        <R key={u.id} t={`${u.full_name} · ${u.email} · ${u.role} · ${u.status}`}>
          {u.status === 'active' ? (
            <button
              className="btn ghost"
              onClick={() => act(`/admin/users/${u.id}/suspend`, 'Account suspended')}
            >
              Suspend
            </button>
          ) : (
            <button
              className="btn ghost"
              onClick={() => act(`/admin/users/${u.id}/activate`, 'Account activated')}
            >
              Activate
            </button>
          )}
        </R>
      ))}
      <h2>Categories</h2>
      <div className="row">
        {o.categories.map((c) => (
          <span className="badge" key={c.id}>
            {c.name}
          </span>
        ))}
      </div>
      <div className="row">
        <input
          aria-label="New category"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          placeholder="New category"
        />
        <button
          className="btn"
          onClick={() =>
            api('/admin/categories', { method: 'POST', body: { name: cat } })
              .then(() => {
                setCat('');
                toast.success('Category added');
                load();
              })
              .catch((e) => toast.error(e.message))
          }
        >
          Add
        </button>
      </div>
    </div>
  );
}
