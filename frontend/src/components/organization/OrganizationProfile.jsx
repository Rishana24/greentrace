import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function OrganizationProfile() {
  const user = useSelector((state) => state.auth?.user);
  const navigate = useNavigate();

  return (
    <div className="organization-profile-page">
      <h1>Organization Profile</h1>
      <p>Organization ID: {user?.orgId}</p>
      <p>Sector: {user?.sector || 'Not specified'}</p>
      <p>Region: {user?.region || 'Not specified'}</p>
      <p>Contact Email: {user?.email}</p>
      <button type="button" onClick={() => navigate('/organization/edit')}>
        Edit Profile
      </button>
    </div>
  );
}