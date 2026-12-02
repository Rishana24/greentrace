

import React from 'react';
import { useSelector } from 'react-redux';

import GovernorDashboard from './GovernorDashboard';
import AuditorDashboard from './AuditorDashboard';
import OrganizationUserDashboard from './OrganizationUserDashboard';

export default function Dashboard() {

    const user = useSelector((state) => state.auth?.user);

    const role = user?.role;

    if (role === 'ROLE_SYSTEM_GOVERNOR') {
        return <GovernorDashboard />;
    }

    if (role === 'ROLE_ENVIRONMENTAL_AUDITOR') {
        return <AuditorDashboard />;
    }

    if (role === 'ROLE_ORG_USER') {
        return <OrganizationUserDashboard />;
    }

    return (
        <div>
            <h2>Unauthorized</h2>
            <p>You do not have permission to access this dashboard.</p>
        </div>
    );
}