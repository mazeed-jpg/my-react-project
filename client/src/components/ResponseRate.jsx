import { Clock } from 'lucide-react';

export function ResponseRate({ rate }) {
  return (
    <p className="response-rate">
      <Clock size={14} />
      {rate == null
        ? 'Response rate: not enough applications yet'
        : `${rate}% of this employer’s applicants have received a response`}
    </p>
  );
}
