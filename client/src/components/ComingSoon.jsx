import { Sparkles, Video, ClipboardCheck, Smartphone, LineChart, CreditCard } from 'lucide-react';

const FEATURES = [
  [Sparkles, 'Smart CV matching', 'Candidates are ranked against each role by skills and experience, so employers see the best fits first.'],
  [Video, 'Video interviews', 'Schedule and run interviews inside JOBIFY once a candidate is shortlisted.'],
  [ClipboardCheck, 'Skills assessments', 'Short tests that let candidates prove skills and give employers a fairer shortlist.'],
  [LineChart, 'Salary insights', 'See typical pay by role and city across Nigeria before you apply or post.'],
  [CreditCard, 'Online payments', 'Pay for featured listings with Naira cards and bank transfer.'],
  [Smartphone, 'Mobile app', 'Apply, track applications and get alerts from your phone.'],
];

export function ComingSoon() {
  return (
    <section className="band">
      <h2>Coming soon</h2>
      <p className="muted">Features we are building next. They are not available yet.</p>
      <ul className="soon">
        {FEATURES.map(([Icon, title, text]) => (
          <li key={title} className="card">
            <Icon size={22} />
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="badge">Coming soon</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
