export default function Profile({ profile, setProfile }) {
  function update(event) {
    setProfile({ ...profile, [event.target.name]: event.target.value });
  }

  return (
    <section className="section page-section narrow-page">
      <span className="eyebrow">YOUR DETAILS</span>
      <h1 className="page-title">Profile</h1>
      <p className="page-intro">Add your name and number so your requests can be identified.</p>
      <div className="form-card">
        <label>Your name<input name="name" value={profile.name} onChange={update} placeholder="Your name" /></label>
        <label>Your phone number<input name="phone" value={profile.phone} onChange={update} placeholder="Your contact number" /></label>
        <p className="form-footnote">Your details are stored in this browser for this demo. Your number is not shown to opportunity posters unless you choose to share it in a future version.</p>
        <p className="notice">Changes save automatically.</p>
      </div>
    </section>
  );
}