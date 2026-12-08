import toast from 'react-hot-toast';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export function Settings() {
  const { user, logout } = useAuth();
  const del = () =>
    confirm('Deactivate your account? You will be logged out.') &&
    api('/account/deactivate', { method: 'POST' })
      .then(() => {
        toast.success('Account deactivated');
        logout();
      })
      .catch((e) => toast.error(e.message));
  return (
    <div className="page narrow">
      <h1>Account settings</h1>
      <div className="card">
        <p>
          Signed in as <b>{user.email}</b> ({user.role}).
        </p>
        <button className="btn ghost" onClick={del}>
          Deactivate account
        </button>
      </div>
    </div>
  );
}
