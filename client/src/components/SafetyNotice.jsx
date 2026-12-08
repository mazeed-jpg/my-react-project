import { ShieldAlert } from 'lucide-react';

export function SafetyNotice() {
  return (
    <aside className="safety" aria-label="Job safety tips">
      <ShieldAlert size={18} />
      <div>
        <b>Stay safe</b>
        <p>
          A real employer will never ask you to pay for a job, training, or a uniform before you
          start. Share contact details only after you are accepted, and report anything that looks
          suspicious.
        </p>
      </div>
    </aside>
  );
}
