import { Link } from "react-router-dom";

export default function Notifications({ notifications, onMarkAllRead }) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <section className="section page-section">
      <span className="eyebrow">STAY UPDATED</span>
      <h1 className="page-title">Notifications</h1>
      <p className="page-intro">New requests on your posts and updates on your applications.</p>

      {unread > 0 && (
        <button className="button button-small button-outline" onClick={onMarkAllRead}>
          Mark all as read
        </button>
      )}

      <div className="notification-list">
        {notifications.map((n) => (
          <Link key={n.id} to={n.link} className={`notification ${n.read ? "" : "unread"}`}>
            <p>{n.message}</p>
            <span className="muted small">{new Date(n.createdAt).toLocaleString()}</span>
          </Link>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="empty-state">No notifications yet. They appear when someone requests your post or answers your request.</div>
      )}
    </section>
  );
}
