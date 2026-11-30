import { useMemo, useState } from "react";
import JobCard from "../components/JobCard";

export default function FindJobs({ jobs, onAccept, requests, profile }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const filtered = useMemo(() => jobs.filter((job) => {
    const matchesType = job.type === "Job";
    const text = `${job.title} ${job.description} ${job.category} ${job.location}`.toLowerCase();
    return matchesType && text.includes(search.toLowerCase()) &&
      (location === "All" || job.locationType === location);
  }), [jobs, search, location]);

  return (
    <section className="section page-section">
      <span className="eyebrow">DISCOVER WORK</span>
      <h1 className="page-title">Find your next job.</h1>
      <p className="page-intro">Explore opportunities from people and businesses.</p>
      <div className="filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs, skills or locations..." />
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option>All</option><option>Local</option><option>Remote</option>
        </select>
      </div>
      <div className="results-line">{filtered.length} opportunities found</div>
      <div className="jobs-grid">
        {filtered.map((job) => <JobCard key={job.id} job={job} onAccept={onAccept} requests={requests} profile={profile} />)}
      </div>
      {filtered.length === 0 && <div className="empty-state">No jobs match that search. Try another keyword.</div>}
    </section>
  );
}