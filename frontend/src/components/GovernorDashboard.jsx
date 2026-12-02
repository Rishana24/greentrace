import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { fetchActivities } from '../store/slices/activitySlice';
import { fetchReports } from '../store/slices/reportSlice';
import { fetchFactors } from '../store/slices/factorSlice';

export default function GovernorDashboard() {

    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth?.user);

    const activities =
        useSelector((state) => state.activities?.items) || [];

    const reports =
        useSelector((state) => state.reports?.items) || [];

    const factors =
        useSelector((state) => state.factors?.items) || [];

    useEffect(() => {
        dispatch(fetchActivities({ page: 0 }));
        dispatch(fetchReports());
        dispatch(fetchFactors());
    }, [dispatch]);

    const totalEmissions = activities.reduce(
        (total, activity) =>
            total + Number(activity.calculatedCo2 || 0),
        0
    );

    const activityCount = activities.length;

    const activeReports = reports.filter(
        (report) =>
            report.status === 'PENDING' ||
            report.status === 'SUBMITTED'
    ).length;

    const pendingReports = reports.filter(
        (report) => report.status === 'PENDING'
    ).length;

    const submittedReports = reports.filter(
        (report) => report.status === 'SUBMITTED'
    ).length;

    const recentActivities = [...activities]
        .sort((a, b) => {
            const dateA = new Date(a.recordDate || 0);
            const dateB = new Date(b.recordDate || 0);

            return dateB - dateA;
        })
        .slice(0, 5);

    const roleName = 'System Governor';

    return (
        <div className="dashboard-container">


            <section className="dashboard-hero">

                <div className="hero-content">

                    <div className="hero-text">

                        <span className="hero-badge">
                            SYSTEM GOVERNOR
                        </span>

                        <h1>
                            Welcome back,
                            <br />
                            {user?.organizationName || 'Administrator'}
                        </h1>

                        <p>
                            Manage emission factors, monitor organizational
                            activities, and oversee environmental reports.
                        </p>

                        <div className="hero-user-info">

                            <span>
                                {user?.email || 'Administrator'}
                            </span>

                            <span>
                                {roleName}
                            </span>

                        </div>

                    </div>

                    <div className="hero-icon">
                        🌱
                    </div>

                </div>

            </section>


            <section className="dashboard-stats">

                <div className="stat-card">

                    <div className="stat-icon">
                        🌍
                    </div>

                    <div className="stat-content">

                        <span className="stat-label">
                            Total Emissions
                        </span>

                        <strong className="stat-value">
                            {totalEmissions.toFixed(2)}
                        </strong>

                        <span className="stat-unit">
                            kg CO₂
                        </span>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        📊
                    </div>

                    <div className="stat-content">

                        <span className="stat-label">
                            Activity Count
                        </span>

                        <strong className="stat-value">
                            {activityCount}
                        </strong>

                        <span className="stat-unit">
                            Activities
                        </span>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        📄
                    </div>

                    <div className="stat-content">

                        <span className="stat-label">
                            Active Reports
                        </span>

                        <strong className="stat-value">
                            {activeReports}
                        </strong>

                        <span className="stat-unit">
                            Reports
                        </span>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        ⚡
                    </div>

                    <div className="stat-content">

                        <span className="stat-label">
                            Emission Factors
                        </span>

                        <strong className="stat-value">
                            {factors.length}
                        </strong>

                        <span className="stat-unit">
                            Factors
                        </span>

                    </div>

                </div>

            </section>

            <section className="dashboard-section">

                <div className="section-heading">

                    <div>
                        <h2>
                            Governor Controls
                        </h2>

                        <p>
                            Manage the environmental data and system resources.
                        </p>
                    </div>

                </div>


                <div className="quick-actions-grid">


                    <Link
                        to="/factors"
                        className="quick-action-card"
                    >

                        <div className="quick-action-icon">
                            ⚡
                        </div>

                        <div className="quick-action-content">

                            <h3>
                                Manage Emission Factors
                            </h3>

                            <p>
                                Add, update, and delete emission factors
                                used for carbon calculations.
                            </p>

                        </div>

                        <span className="quick-action-arrow">
                            →
                        </span>

                    </Link>



                    <Link
                        to="/activities"
                        className="quick-action-card"
                    >

                        <div className="quick-action-icon">
                            📊
                        </div>

                        <div className="quick-action-content">

                            <h3>
                                Manage Activities
                            </h3>

                            <p>
                                View and manage recorded organizational
                                activities.
                            </p>

                        </div>

                        <span className="quick-action-arrow">
                            →
                        </span>

                    </Link>



                    <Link
                        to="/reports"
                        className="quick-action-card"
                    >

                        <div className="quick-action-icon">
                            📄
                        </div>

                        <div className="quick-action-content">

                            <h3>
                                View Reports
                            </h3>

                            <p>
                                Review organizational carbon footprint
                                reports.
                            </p>

                        </div>

                        <span className="quick-action-arrow">
                            →
                        </span>

                    </Link>

                </div>

            </section>

            <section className="dashboard-section">

                <div className="section-heading">

                    <div>
                        <h2>
                            Report Overview
                        </h2>

                        <p>
                            Current status of environmental reports.
                        </p>
                    </div>

                    <Link
                        to="/reports"
                        className="section-link"
                    >
                        View Reports →
                    </Link>

                </div>


                <div className="report-summary-grid">

                    <div className="summary-card">

                        <span className="summary-label">
                            Pending
                        </span>

                        <strong className="summary-value">
                            {pendingReports}
                        </strong>

                    </div>


                    <div className="summary-card">

                        <span className="summary-label">
                            Submitted
                        </span>

                        <strong className="summary-value">
                            {submittedReports}
                        </strong>

                    </div>


                    <div className="summary-card">

                        <span className="summary-label">
                            Total Reports
                        </span>

                        <strong className="summary-value">
                            {reports.length}
                        </strong>

                    </div>

                </div>

            </section>


            <section className="dashboard-section">

                <div className="section-heading">

                    <div>

                        <h2>
                            Recent Activities
                        </h2>

                        <p>
                            Latest recorded organizational activities.
                        </p>

                    </div>

                    <Link
                        to="/activities"
                        className="section-link"
                    >
                        View Activities →
                    </Link>

                </div>


                {recentActivities.length === 0 ? (

                    <div className="empty-state">

                        <div className="empty-icon">
                            📊
                        </div>

                        <h3>
                            No activities yet
                        </h3>

                        <p>
                            No environmental activities have been recorded.
                        </p>

                    </div>

                ) : (

                    <div className="recent-activities-list">

                        {recentActivities.map((activity) => (

                            <div
                                className="recent-activity-card"
                                key={activity.id}
                            >

                                <div className="activity-main">

                                    <div className="activity-icon">
                                        🌱
                                    </div>

                                    <div>

                                        <h3>
                                            {activity.activityType ||
                                                activity.factor?.activityType ||
                                                activity.category ||
                                                'Activity'}
                                        </h3>

                                        <p>
                                            {activity.recordDate
                                                ? new Date(
                                                    activity.recordDate
                                                ).toLocaleDateString()
                                                : 'Date not available'}
                                        </p>

                                    </div>

                                </div>


                                <div className="activity-emission">

                                    <strong>
                                        {Number(
                                            activity.calculatedCo2 || 0
                                        ).toFixed(2)}
                                    </strong>

                                    <span>
                                        kg CO₂
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* =====================================
                ENVIRONMENTAL INSIGHT
            ===================================== */}

            <section className="dashboard-insight">

                <div className="insight-icon">
                    💡
                </div>

                <div className="insight-content">

                    <h2>
                        Environmental Insight
                    </h2>

                    <p>
                        Your organization's current carbon footprint is
                        calculated from the activities recorded in the
                        system. Continue monitoring activities and emission
                        factors to maintain accurate environmental reports.
                    </p>

                </div>

            </section>


            {/* =====================================
                FOOTER
            ===================================== */}

            <footer className="dashboard-footer">

                <span>
                    GreenTrace Environmental Management
                </span>

                <span>
                    {factors.length} emission factors available
                </span>

            </footer>

        </div>
    );
}