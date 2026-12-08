import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

export default function Home({ jobs, onAccept, requests, profile, saved, onToggleSave }) {
  const recentJobs = jobs.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">THE SIMPLE WAY TO CONNECT</span>
          <h1>Find work.<br /><span>Get connected.</span></h1>
          <p>Discover jobs, find people who need your skills, or post an opportunity of your own.</p>
          <div className="hero-actions">
            <Link className="button" to="/jobs">Explore opportunities</Link>
            <Link className="button button-outline" to="/post">Post an opportunity</Link>
          </div>
          <p className="hero-note">No in-app chat. Just accept, get approved and connect directly.</p>
        </div>
        <div className="hero-panel">
          <div className="panel-icon">✦</div>
          <p className="panel-label">YOUR NEXT OPPORTUNITY</p>
          <h2>One connection can open a door.</h2>
          <div className="panel-line"><span>01</span> Discover an opportunity</div>
          <div className="panel-line"><span>02</span> Send an acceptance request</div>
          <div className="panel-line"><span>03</span> Get approved and connect</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">START EXPLORING</span><h2>What are you looking for?</h2></div>
        </div>
        <div className="choice-grid">
          <Link to="/jobs" className="choice-card"><span className="choice-icon">↗</span><h3>Find a job</h3><p>Discover work opportunities posted by people and businesses.</p><span className="text-link">Browse jobs →</span></Link>
          <Link to="/services" className="choice-card"><span className="choice-icon">✳</span><h3>Find a service</h3><p>Find people looking for skills, services and project support.</p><span className="text-link">Browse requests →</span></Link>
          <Link to="/post" className="choice-card"><span className="choice-icon">＋</span><h3>Post an opportunity</h3><p>Let people know what work or service you need.</p><span className="text-link">Create a post →</span></Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">FRESHLY POSTED</span><h2>Recent opportunities</h2></div>
          <Link className="text-link" to="/jobs">View all →</Link>
        </div>
        <div className="jobs-grid">
          {recentJobs.map((job) => <JobCard key={job.id} job={job} onAccept={onAccept} requests={requests} profile={profile} saved={saved} onToggleSave={onToggleSave} />)}
        </div>
      </section>
    </>
  );
}