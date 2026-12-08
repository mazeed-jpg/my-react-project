import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';

export function EditJob() {
  const { id } = useParams();
  const n = useNavigate();
  const [j, setJ] = useState();
  useEffect(() => {
    api('/jobs/' + id).then(setJ);
  }, [id]);
  if (!j) return <LoadingSpinner />;
  const save = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
      await api('/jobs/' + id, { method: 'PATCH', body: d });
      toast.success('Job updated');
      n('/employer');
    } catch (er) {
      toast.error(er.message);
    }
  };
  return (
    <form className="card auth wide" onSubmit={save}>
      <h1>Edit job</h1>
      <input name="title" required defaultValue={j.title} />
      <textarea name="description" rows="5" required defaultValue={j.description} />
      <textarea name="requirements" rows="3" defaultValue={j.requirements || ''} />
      <input name="location" defaultValue={j.location || ''} />
      <div className="row">
        <input name="salary_min" type="number" defaultValue={j.salary_min || ''} />
        <input name="salary_max" type="number" defaultValue={j.salary_max || ''} />
      </div>
      <label>
        Deadline
        <input name="deadline" type="date" defaultValue={j.deadline?.slice(0, 10) || ''} />
      </label>
      <button className="btn">Save changes</button>
    </form>
  );
}
