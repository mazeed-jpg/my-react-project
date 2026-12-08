import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BadgeCheck } from 'lucide-react';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { FormField } from '../components/FormField.jsx';

export function CompanySettings() {
  const [c, setC] = useState();
  const [v, setV] = useState({});
  useEffect(() => {
    api('/employer/company')
      .then(setC)
      .catch((e) => toast.error(e.message));
  }, []);
  if (!c) return <LoadingSpinner />;
  const save = async (e) => {
    e.preventDefault();
    try {
      setC({
        ...c,
        ...(await api('/employer/company', { method: 'PUT', form: new FormData(e.target) })),
      });
      toast.success('Company saved');
    } catch (er) {
      toast.error(er.message);
    }
  };
  return (
    <div className="page narrow">
      <h1>Company profile {c.verified && <BadgeCheck className="ok" />}</h1>
      <form className="card auth wide" onSubmit={save}>
        <FormField l="Name">
          <input name="name" required defaultValue={c.name} />
        </FormField>
        <FormField l="Description">
          <textarea name="description" rows="4" defaultValue={c.description || ''} />
        </FormField>
        <FormField l="Website">
          <input name="website" defaultValue={c.website || ''} />
        </FormField>
        <FormField l="Location">
          <input name="location" defaultValue={c.location || ''} />
        </FormField>
        <FormField l="Official contact email (shown to accepted candidates)">
          <input name="contact_email" type="email" defaultValue={c.contact_email || ''} />
        </FormField>
        <FormField l="Official contact phone">
          <input name="contact_phone" defaultValue={c.contact_phone || ''} />
        </FormField>
        <FormField l="Logo">
          <input type="file" name="logo" accept="image/*" />
        </FormField>
        <FormField l="Cover image">
          <input type="file" name="cover" accept="image/*" />
        </FormField>
        <button className="btn">Save company</button>
      </form>
      <h2>Verification</h2>
      {c.verified ? (
        <p>Your company is verified.</p>
      ) : c.verification === 'pending' ? (
        <p>Your request is being reviewed.</p>
      ) : (
        <div className="card auth wide">
          <input
            placeholder="Business registration number (e.g. RC123456)"
            onChange={(e) => setV({ ...v, reg_number: e.target.value })}
          />
          <textarea
            rows="3"
            placeholder="Anything else that helps us verify your business"
            onChange={(e) => setV({ ...v, details: e.target.value })}
          />
          <button
            className="btn"
            onClick={() =>
              api('/employer/verification', { method: 'POST', body: v })
                .then(() => {
                  toast.success('Submitted for review');
                  setC({ ...c, verification: 'pending' });
                })
                .catch((e) => toast.error(e.message))
            }
          >
            Submit for verification
          </button>
        </div>
      )}
    </div>
  );
}
