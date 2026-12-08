
import { useEffect } from "react";

function phoneLinks(number) {
  const raw = String(number || "").trim();
  const digits = raw.replace(/\D/g, "");
  const international = raw.startsWith("+") ? digits : digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
  return { tel: raw ? `tel:${raw.replace(/[^\d+]/g,"")}` : "", whatsapp: international ? `https://wa.me/${international}` : "" };
}
function ContactActions({ number }) {
  if (!number) return <p className="muted small">No phone number was provided.</p>;
  const links=phoneLinks(number);
  return <div className="contact-actions"><a className="button button-small" href={links.tel}>Call</a><a className="button button-small button-whatsapp" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><span className="contact-number">{number}</span></div>;
}
export default function Notifications({ jobs, requests, profile, onUpdateRequest, onSeen }) {
  useEffect(()=>{ onSeen?.(); },[]);
  const incoming=requests.filter(r=>r.posterName===profile.name);
  const outgoing=requests.filter(r=>r.seekerName===profile.name);
  return <section className="section page-section">
    <span className="eyebrow">YOUR ACTIVITY</span><h1 className="page-title">Notifications & bookings.</h1>
    <p className="page-intro">Track requests, approvals and the people you're connected with.</p>
    <div className="dashboard-grid notification-grid">
      <div className="dashboard-card"><h2>Requests received <span className="sub-count">{incoming.length}</span></h2>
        {incoming.length===0?<p className="muted">No one has requested your opportunities yet.</p>:incoming.map(r=>{
          const job=jobs.find(j=>j.id===r.jobId);
          return <article className="notification-item" key={r.id}>
            <div className="notification-heading"><div><strong>{r.seekerName}</strong><p className="muted small">Requested: {job?.title || "Opportunity"}</p></div><span className={`status-pill ${r.status}`}>{r.status}</span></div>
            {r.status==="pending"?<div className="request-actions"><button className="button button-small" onClick={()=>onUpdateRequest(r.id,"approved")}>Approve request</button><button className="button button-small button-danger" onClick={()=>onUpdateRequest(r.id,"declined")}>Decline</button></div>:r.status==="approved"?<div className="approved-contact-block"><p className="success-note">Approved — you can now contact each other.</p><ContactActions number={r.seekerPhone}/></div>:<p className="muted small">This request was declined.</p>}
          </article>;
        })}
      </div>
      <div className="dashboard-card"><h2>Requests sent <span className="sub-count">{outgoing.length}</span></h2>
        {outgoing.length===0?<p className="muted">You haven't requested any opportunities yet.</p>:outgoing.map(r=>{
          const job=jobs.find(j=>j.id===r.jobId);
          return <article className="notification-item" key={r.id}>
            <div className="notification-heading"><div><strong>{job?.title || "Opportunity"}</strong><p className="muted small">Posted by {r.posterName || job?.posterName || "Jobify member"}</p></div><span className={`status-pill ${r.status}`}>{r.status}</span></div>
            {r.status==="pending"?<p className="muted small">Waiting for the poster to review your request. Contact details are hidden.</p>:r.status==="approved"?<div className="approved-contact-block"><p className="success-note">Approved — you can now contact the poster.</p><ContactActions number={job?.phone}/></div>:<p className="muted small">The poster declined this request. Contact details remain private.</p>}
          </article>;
        })}
      </div>
    </div>
    <p className="privacy-note">Privacy: phone numbers are only displayed on approved requests. This project currently stores demo data in this browser; a real public launch needs a secure backend and user accounts.</p>
  </section>;
}
