import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostOpportunity({ onAddJob, profile }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", type: "Job", category: "", description: "", budget: "",
    locationType: "Local", location: "", phone: profile.phone || "",
  });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.phone.trim()) {
      setError("Please add a title, description and contact phone number.");
      return;
    }
    if (form.locationType === "Local" && !form.location.trim()) {
      setError("Add the area or city for a local opportunity.");
      return;
    }

    onAddJob({
      ...form,
      id: crypto.randomUUID(),
      posterName: profile.name || "Jobify member",
      createdAt: new Date().toISOString(),
      status: "open",
    });
    navigate("/dashboard");
  }

  return (
    <section className="section page-section narrow-page">
      <span className="eyebrow">CREATE A LISTING</span>
      <h1 className="page-title">Post an opportunity.</h1>
      <p className="page-intro">Share the work or service you need. People can request to accept it.</p>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>Opportunity title<input name="title" value={form.title} onChange={updateField} placeholder="e.g. Need a social media designer" /></label>
        <div className="form-row">
          <label>Listing type<select name="type" value={form.type} onChange={updateField}><option>Job</option><option>Service</option></select></label>
          <label>Category<input name="category" value={form.category} onChange={updateField} placeholder="e.g. Design" /></label>
        </div>
        <label>Description<textarea name="description" value={form.description} onChange={updateField} rows="5" placeholder="Explain what needs to be done..." /></label>
        <label>Budget or payment<input name="budget" value={form.budget} onChange={updateField} placeholder="e.g. ₦30,000 or Negotiable" /></label>
        <div className="form-row">
          <label>Opportunity location<select name="locationType" value={form.locationType} onChange={updateField}><option>Local</option><option>Remote</option></select></label>
          <label>{form.locationType === "Remote" ? "Remote details" : "City / area"}<input name="location" value={form.location} onChange={updateField} placeholder={form.locationType === "Remote" ? "e.g. Anywhere" : "e.g. Ikeja, Lagos"} /></label>
        </div>
        <label>Phone number <span className="muted">(only shown after you approve someone)</span><input name="phone" value={form.phone} onChange={updateField} placeholder="Your contact number" /></label>
        {error && <p className="error-message">{error}</p>}
        <button className="button button-full" type="submit">Publish opportunity</button>
        <p className="form-footnote">Your phone number is not displayed publicly. You approve requests from your dashboard first.</p>
      </form>
    </section>
  );
}