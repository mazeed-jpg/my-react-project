import { STATIC_CONTENT } from '../utils/staticContent.js';

export const StaticPage = ({ k }) => (
  <div className="page narrow">
    <h1>{STATIC_CONTENT[k][0]}</h1>
    <p>{STATIC_CONTENT[k][1]}</p>
  </div>
);
