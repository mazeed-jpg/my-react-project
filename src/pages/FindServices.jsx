import { useMemo, useState } from "react";
import JobCard from "../components/JobCard";

export default function FindServices({ jobs, onAccept, requests, profile, saved, onToggleSave }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const filtered = useMemo(() => jobs.filter((job) => {
    const matchesType = job.type === "Service";
    const text = `${job.title} ${job.description} ${job.category} ${job.location}`.toLowerCase();
    return matchesType && text.includes(search.toLowerCase()) &&
      (location === "All" || job.locationType === location);
  }), [jobs, search, location]);

  return (
    <section className="section page-section">
      <span className="eyebrow">FIND PEOPLE WHO NEED YOUR SKILLS</span>
      <h1 className="page-title">Find service requests.</h1>
      <p className="page-intro">Discover people looking for services, skills or project help.</p>
      <div className="filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services, skills or locations..." />
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option>All</option><option>Local</option><option>Remote</option>
        </select>
      </div>
      <div className="results-line">{filtered.length} service requests found</div>
      <div className="jobs-grid">
        {filtered.map((job) => <JobCard key={job.id} job={job} onAccept={onAccept} requests={requests} profile={profile} saved={saved} onToggleSave={onToggleSave} />)}
      </div>
      {filtered.length === 0 && <div className="empty-state">No service requests match that search.</div>}
    </section>
  );
}