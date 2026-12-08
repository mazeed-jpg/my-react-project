
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

export default function Login({ profile, onLogin }) {
  const [name,setName]=useState(profile?.name || "");
  const [phone,setPhone]=useState(profile?.phone || "");
  const [error,setError]=useState("");
  const navigate=useNavigate();
  if(profile) return <Navigate to="/dashboard" replace/>;
  function submit(e){
    e.preventDefault();
    if(name.trim().length<2){setError("Please enter your name.");return;}
    if(phone.trim().length<7){setError("Enter a valid phone number so approved contacts can reach you.");return;}
    onLogin({name:name.trim(),phone:phone.trim()});
    navigate("/dashboard");
  }
  return <section className="section page-section narrow-page login-wrap">
    <span className="eyebrow">WELCOME TO JOBIFY</span><h1 className="page-title">Log in or join.</h1>
    <p className="page-intro">Enter your name and phone number to continue. This demo stores your profile in this browser.</p>
    <form className="form-card" onSubmit={submit}>
      <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Alex Johnson" autoComplete="name"/></label>
      <label>Phone number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="e.g. +234 801 234 5678" autoComplete="tel"/></label>
      {error && <p className="error-message">{error}</p>}
      <button className="button button-full" type="submit">Continue to Jobify</button>
      <p className="form-footnote">Your phone number is kept private and is only revealed to the other person after a booking request is approved.</p>
    </form>
    <p className="login-browse">Just browsing? <Link to="/jobs" className="text-link">Explore opportunities</Link></p>
  </section>;
}
