import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { fetchActivities } from '../store/slices/activitySlice';
import { fetchReports } from '../store/slices/reportSlice';
import { fetchFactors } from '../store/slices/factorSlice';

export default function AuditorDashboard() {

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

    return (
        <div className="dashboard-container">

            <section className="dashboard-hero">

                <div className="hero-content">

                    <div className="hero-text">

                        <span className="hero-badge">
                            ENVIRONMENTAL AUDITOR
                        </span>

                        <h1>
                            Welcome back,
                            <br />
                            {user?.organizationName || 'Auditor'}
                        </h1>

                        <p>
                            Monitor environmental activities, review
                            carbon reports, and generate organizational
                            footprint reports.
                        </p>

                        <div className="hero-user-info">

                            <span>
                                {user?.email || 'Auditor'}
                            </span>

                            <span>
                                Environmental Auditor
                            </span>

                        </div>

                    </div>

                    <div className="hero-icon">
                        🔍
                    </div>

                </div>

            </section>


            {/* =====================================
                STATISTICS
            ===================================== */}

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
                            Read Only
                        </span>

                    </div>

                </div>

            </section>

            <section className="dashboard-section">

                <div className="section-heading">

                    <div>

                        <h2>
                            Auditor Controls
                        </h2>

                        <p>
                            Review activities, generate reports, and
                            inspect emission factors.
                        </p>

                    </div>

                </div>


                <div className="quick-actions-grid">


                    <Link
                        to="/activities"
                        className="quick-action-card"
                    >

                        <div className="quick-action-icon">
                            📊
                        </div>

                        <div className="quick-action-content">

                            <h3>
                                Log Activities
                            </h3>

                            <p>
                                Record and review environmental activities
                                for the organization.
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
                                Generate & Review Reports
                            </h3>

                            <p>
                                Generate organizational carbon footprint
                                reports and review existing reports.
                            </p>

                        </div>

                        <span className="quick-action-arrow">
                            →
                        </span>

                    </Link>


                    <Link
                        to="/factors"
                        className="quick-action-card"
                    >

                        <div className="quick-action-icon">
                            👁️
                        </div>

                        <div className="quick-action-content">

                            <h3>
                                View Emission Factors
                            </h3>

                            <p>
                                View the emission factors used by the
                                system. Read-only access.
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
                            Review the current environmental report status.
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
                            Latest environmental activities recorded
                            for the organization.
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
                AUDITOR INSIGHT
            ===================================== */}

            <section className="dashboard-insight">

                <div className="insight-icon">
                    🔍
                </div>

                <div className="insight-content">

                    <h2>
                        Auditor Insight
                    </h2>

                    <p>
                        Review recorded activities and emission factors
                        carefully before generating environmental reports.
                        Accurate activity data helps maintain reliable
                        carbon footprint calculations.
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