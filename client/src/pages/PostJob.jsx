import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../services/api.js';

export function PostJob() {
  const n = useNavigate();
  const [f, setF] = useState({ currency: 'NGN' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (draft) => async (e) => {
    e.preventDefault();
    if (!f.title || !f.description) return toast.error('Title and description are required.');
    setBusy(true);
    try {
      await api('/jobs', {
        method: 'POST',
        body: {
          ...f,
          draft,
          skills: (f.skills || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
      toast.success(draft ? 'Draft saved' : 'Submitted for admin approval');
      n('/employer');
    } catch (er) {
      toast.error(er.message);
    }
    setBusy(false);
  };
  return (
    <form className="card auth wide" onSubmit={submit(false)}>
      <h1>Post a job</h1>
      <input required placeholder="Job title" onChange={set('title')} />
      <textarea required rows="5" placeholder="Description" onChange={set('description')} />
      <textarea rows="3" placeholder="Requirements" onChange={set('requirements')} />
      <input placeholder="Skills (comma separated)" onChange={set('skills')} />
      <input placeholder="Location" onChange={set('location')} />
      <select aria-label="Work mode" onChange={set('work_mode')}>
        <option value="">Work mode</option>
        <option value="remote">Remote</option>
        <option value="hybrid">Hybrid</option>
        <option value="onsite">On-site</option>
      </select>
      <div className="row">
        <input type="number" placeholder="Min salary (₦)" onChange={set('salary_min')} />
        <input type="number" placeholder="Max salary (₦)" onChange={set('salary_max')} />
      </div>
      <label>
        Deadline
        <input type="date" onChange={set('deadline')} />
      </label>
      <div className="row">
        <button className="btn" disabled={busy}>
          Publish
        </button>
        <button type="button" className="btn ghost" disabled={busy} onClick={submit(true)}>
          Save draft
        </button>
      </div>
    </form>
  );
}
