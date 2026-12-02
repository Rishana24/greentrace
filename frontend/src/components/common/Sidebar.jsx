

import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const linkClass = ({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link');

  return (
    <aside className="sidebar">
      <NavLink to="/" className={linkClass} end>
        Dashboard
      </NavLink>
      <NavLink to="/activities" className={linkClass}>
        Activities
      </NavLink>
      <NavLink to="/reports" className={linkClass}>
        Reports
      </NavLink>
      <NavLink to="/factors" className={linkClass}>
        Factors
      </NavLink>
      <NavLink to="/organization" className={linkClass}>
        Organization
      </NavLink>
    </aside>
  );
}

