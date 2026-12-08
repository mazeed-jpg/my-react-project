import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { FormField } from '../components/FormField.jsx';

export function Profile() {
  const [p, setP] = useState();
  const [busy, setBusy] = useState(false);
  const [al, setAl] = useState([]);
  const [cats, setCats] = useState([]);
  const [na, setNa] = useState({});
  const load = () => {
    api('/profile')
      .then(setP)
      .catch((e) => toast.error(e.message));
    api('/alerts').then(setAl);
  };
  useEffect(() => {
    load();
    api('/categories').then(setCats);
  }, []);
  if (!p) return <LoadingSpinner />;
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const fd = new FormData(e.target);
    try {
      setP(await api('/profile', { method: 'PUT', form: fd }));
      toast.success('Profile saved');
    } catch (er) {
      toast.error(er.message);
    }
    setBusy(false);
  };
  const j = (a) => (a || []).join(', '),
    L = (a) => (a || []).join('\n');
  return (
    <div className="page narrow">
      <h1>Your profile</h1>
      <div
        className="meter"
        role="progressbar"
        aria-valuenow={p.completion}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div style={{ width: p.completion + '%' }} />
      </div>
      <p>{p.completion}% complete</p>
      <form className="card auth wide" onSubmit={save}>
        <FormField l="Full name">
          <input name="full_name" defaultValue={p.full_name} />
        </FormField>
        <FormField l="Phone">
          <input name="phone" defaultValue={p.phone || ''} />
        </FormField>
        <FormField l="Headline">
          <input name="headline" defaultValue={p.headline || ''} />
        </FormField>
        <FormField l="About you">
          <textarea name="bio" rows="3" defaultValue={p.bio || ''} />
        </FormField>
        <FormField l="Skills (comma separated)">
          <input name="skills" defaultValue={j(p.skills)} />
        </FormField>
        <FormField l="Education (one per line)">
          <textarea name="education" rows="3" defaultValue={L(p.education)} />
        </FormField>
        <FormField l="Work experience (one per line)">
          <textarea name="experience" rows="3" defaultValue={L(p.experience)} />
        </FormField>
        <FormField l="Certifications and portfolio links (comma separated)">
          <input name="portfolio_links" defaultValue={j(p.portfolio_links)} />
        </FormField>
        <FormField l="Preferred locations (comma separated)">
          <input name="preferred_locations" defaultValue={j(p.preferred_locations)} />
        </FormField>
        <FormField l="Expected salary (₦)">
          <input name="expected_salary" type="number" defaultValue={p.expected_salary || ''} />
        </FormField>
        <FormField l="Employment preference">
          <select name="employment_pref" defaultValue={p.employment_pref || ''}>
            <option value="">Any</option>
            <option>full-time</option>
            <option>part-time</option>
            <option>contract</option>
            <option>internship</option>
          </select>
        </FormField>
        <FormField l={'Profile picture' + (p.avatar_path ? ' (uploaded)' : '')}>
          <input type="file" name="avatar" accept="image/*" />
        </FormField>
        <FormField l={'CV' + (p.cv_path ? ' (uploaded)' : '')}>
          <input type="file" name="cv" accept=".pdf,.doc,.docx" />
        </FormField>
        <button className="btn" disabled={busy}>
          {busy ? 'Saving…' : 'Save profile'}
        </button>
      </form>
      <h2>Job alerts</h2>
      {al.map((a) => (
        <div className="card row" key={a.id}>
          <span>
            {a.category || 'Any category'} · {a.location || 'Any location'}
          </span>
          <button
            className="btn ghost"
            onClick={() => api('/alerts/' + a.id, { method: 'DELETE' }).then(load)}
          >
            Delete
          </button>
        </div>
      ))}
      <div className="row">
        <select
          aria-label="Category"
          onChange={(e) => setNa({ ...na, category_id: e.target.value })}
        >
          <option value="">Any category</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          aria-label="Location"
          placeholder="Location"
          onChange={(e) => setNa({ ...na, location: e.target.value })}
        />
        <button
          className="btn"
          onClick={() =>
            api('/alerts', { method: 'POST', body: na })
              .then(() => {
                toast.success('Alert added');
                load();
              })
              .catch((e) => toast.error(e.message))
          }
        >
          Add alert
        </button>
      </div>
    </div>
  );
}
