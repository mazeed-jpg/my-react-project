export const money = (j) =>
  j.salary_min
    ? `${j.currency === 'NGN' ? '₦' : j.currency + ' '}${(+j.salary_min).toLocaleString()}${j.salary_max ? ' – ' + (+j.salary_max).toLocaleString() : ''}`
    : 'Salary not stated';
