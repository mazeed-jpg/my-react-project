import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

export default function SavedJobs({ jobs, onAccept, requests, profile, saved, onToggleSave }) {
  const savedJobs = saved.map((id) => jobs.find((job) => job.id === id)).filter(Boolean);

  return (
    <section className="section page-section">
      <span className="eyebrow">YOUR SHORTLIST</span>
      <h1 className="page-title">Saved jobs.</h1>
      <p className="page-intro">Opportunities you bookmarked to come back to.</p>
      <div className="jobs-grid">
        {savedJobs.map((job) => (
          <JobCard key={job.id} job={job} onAccept={onAccept} requests={requests} profile={profile} saved={saved} onToggleSave={onToggleSave} />
        ))}
      </div>
      {savedJobs.length === 0 && (
        <div className="empty-state">Nothing saved yet. Tap ☆ on any job to save it. <Link className="text-link" to="/jobs">Browse jobs</Link></div>
      )}
    </section>
  );
}
