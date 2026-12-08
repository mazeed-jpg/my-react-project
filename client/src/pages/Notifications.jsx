import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../services/api.js';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { EmptyState } from '../components/EmptyState.jsx';

export function Notifications() {
  const [n, setN] = useState();
  useEffect(() => {
    api('/notifications')
      .then((d) => {
        setN(d);
        api('/notifications/read', { method: 'POST' });
      })
      .catch((e) => toast.error(e.message));
  }, []);
  if (!n) return <LoadingSpinner />;
  return (
    <div className="page narrow">
      <h1>Notifications</h1>
      {!n.length ? (
        <EmptyState text="Nothing new yet." />
      ) : (
        n.map((x) => (
          <div key={x.id} className={'card' + (x.read ? '' : ' unread')}>
            {x.message}
            <small> {new Date(x.created_at).toLocaleString()}</small>
          </div>
        ))
      )}
    </div>
  );
}
