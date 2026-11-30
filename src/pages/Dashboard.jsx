import { Link } from "react-router-dom";

export default function Dashboard({ jobs, requests, onUpdateRequest, profile }) {
  const myJobs = jobs.filter((job) => job.posterName === profile.name && !job.id.startsWith("sample-"));
  const myRequests = requests.filter((request) => request.seekerName === profile.name);

  return (
    <section className="section page-section">
      <span className="eyebrow">YOUR JOBIFY SPACE</span>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-intro">Manage your listings and acceptance requests.</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Your opportunities</h2>
          {myJobs.length === 0 ? <p className="muted">You haven't posted anything yet.</p> : myJobs.map((job) => (
            <div className="dashboard-item" key={job.id}><div><strong>{job.title}</strong><p className="muted small">{job.type} · {job.locationType}</p></div><span className="status-pill open">Open</span></div>
          ))}
          <Link to="/post" className="text-link">＋ Post an opportunity</Link>
        </div>

        <div className="dashboard-card">
          <h2>Requests for your posts</h2>
          {requests.filter((request) => myJobs.some((job) => job.id === request.jobId)).length === 0
            ? <p className="muted">No one has requested your opportunities yet.</p>
            : requests.filter((request) => myJobs.some((job) => job.id === request.jobId)).map((request) => {
              const job = jobs.find((item) => item.id === request.jobId);
              return (
                <div className="request-item" key={request.id}>
                  <div><strong>{request.seekerName}</strong><p className="muted small">Requested: {job?.title}</p></div>
                  {request.status === "pending" ? <div className="request-actions"><button className="button button-small" onClick={() => onUpdateRequest(request.id, "approved")}>Approve</button><button className="button button-small button-danger" onClick={() => onUpdateRequest(request.id, "declined")}>Decline</button></div> : <span className={`status-pill ${request.status}`}>{request.status}</span>}
                </div>
              );
            })}
          <p className="form-footnote">Approving a request authorizes the accepted person to see your phone number.</p>
        </div>

        <div className="dashboard-card">
          <h2>Your acceptance requests</h2>
          {myRequests.length === 0 ? <p className="muted">You haven't accepted any opportunities yet.</p> : myRequests.map((request) => {
            const job = jobs.find((item) => item.id === request.jobId);
            return <div className="dashboard-item" key={request.id}><div><strong>{job?.title || "Opportunity"}</strong><p className="muted small">Request status: {request.status}</p>{request.status === "approved" && <p className="approved-contact">Poster number: {job?.phone || "No number supplied"}</p>}</div><span className={`status-pill ${request.status}`}>{request.status}</span></div>;
          })}
        </div>
      </div>
    </section>
  );
}