import { useMemo, useState } from "react";
import JobCard from "../components/JobCard";

export default function FindJobs({ jobs, onAccept, requests, profile, saved, onToggleSave }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const categories = useMemo(
    () => ["All", ...new Set(jobs.filter((job) => job.type === "Job").map((job) => job.category))],
    [jobs]
  );

  const filtered = useMemo(() => {
    const list = jobs.filter((job) => {
      const text = `${job.title} ${job.description} ${job.category} ${job.location}`.toLowerCase();
      return (
        job.type === "Job" &&
        text.includes(search.toLowerCase()) &&
        (location === "All" || job.locationType === location) &&
        (category === "All" || job.category === category)
      );
    });
    return [...list].sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [jobs, search, location, category, sort]);

  return (
    <section className="section page-section">
      <span className="eyebrow">DISCOVER WORK</span>
      <h1 className="page-title">Find your next job.</h1>
      <p className="page-intro">Explore opportunities from people and businesses.</p>
      <div className="filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs, skills or locations..." aria-label="Search jobs" />
        <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Location type">
          <option>All</option><option>Local</option><option>Remote</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {categories.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="newest">Newest</option><option value="title">Title A–Z</option>
        </select>
      </div>
      <div className="results-line">{filtered.length} opportunities found</div>
      <div className="jobs-grid">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} onAccept={onAccept} requests={requests} profile={profile} saved={saved} onToggleSave={onToggleSave} />
        ))}
      </div>
      {filtered.length === 0 && <div className="empty-state">No jobs match that search. Try another keyword.</div>}
    </section>
  );
}
