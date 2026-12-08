import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function AuthForm({ mode }) {
  const { login, register } = useAuth();
  const n = useNavigate();
  const [f, setF] = useState({ role: 'seeker' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await (mode === 'login' ? login : register)(f);
      n({ seeker: '/applications', employer: '/employer', admin: '/admin' }[u.role]);
    } catch (er) {
      toast.error(er.message);
    }
    setBusy(false);
  };
  return (
    <form className="card auth" onSubmit={submit}>
      <h1>{mode === 'login' ? 'Log in' : 'Create your account'}</h1>
      {mode === 'register' && (
        <>
          <select aria-label="Role" onChange={set('role')}>
            <option value="seeker">I'm looking for work</option>
            <option value="employer">I'm hiring</option>
          </select>
          <input required placeholder="Full name" onChange={set('full_name')} />
          <input placeholder="Phone" onChange={set('phone')} />
          {f.role === 'employer' && (
            <input required placeholder="Company name" onChange={set('company_name')} />
          )}
        </>
      )}
      <input required type="email" placeholder="Email" onChange={set('email')} />
      <input
        required
        type="password"
        minLength="8"
        placeholder="Password (8+ characters)"
        onChange={set('password')}
      />
      <button className="btn" disabled={busy}>
        {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
      </button>
    </form>
  );
}
