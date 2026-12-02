import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <nav className="breadcrumbs">
      <Link to="/">Home</Link>
      {segments.map((segment, idx) => {
        const path = '/' + segments.slice(0, idx + 1).join('/');
        return (
          <span key={path}>
            {' / '}
            <Link to={path}>{decodeURIComponent(segment)}</Link>
          </span>
        );
      })}
    </nav>
  );
}

