import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

import { getAuthHeader } from '../../utils/auth';

export default function ReportDetail() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [submitting, setSubmitting] = useState(false);
    const [deleting, setDeleting] = useState(false);


    const user = JSON.parse(
        localStorage.getItem('user') || 'null'
    );

    const isGovernor =
        user?.role === 'ROLE_SYSTEM_GOVERNOR';

    const isAuditor =
        user?.role === 'ROLE_ENVIRONMENTAL_AUDITOR';
    

    useEffect(() => {

        const fetchReport = async () => {

            try {

                setLoading(true);
                setError('');

                const response = await axios.get(
                    `/api/reports/${id}`,
                    {
                        headers: {
                            ...getAuthHeader()
                        }
                    }
                );

                setReport(response.data);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    'Failed to load report'
                );

            } finally {

                setLoading(false);

            }
        };

        fetchReport();

    }, [id]);



    const getStatusText = (status) => {

        switch (String(status || '').toUpperCase()) {

            case 'PENDING':
                return 'Pending';

            case 'SUBMITTED':
                return 'Submitted';

            case 'ARCHIVED':
                return 'Archived';

            default:
                return status || 'Unknown';

        }
    };


    const handleSubmit = async () => {

        const confirmed = window.confirm(
            'Are you sure you want to submit this report?'
        );

        if (!confirmed) {
            return;
        }

        try {

            setSubmitting(true);
            setError('');
            setSuccess('');

            const response = await axios.patch(
                `/api/reports/${id}/submit`,
                null,
                {
                    headers: {
                        ...getAuthHeader()
                    }
                }
            );

            setReport(response.data);

            setSuccess(
                'Report submitted successfully.'
            );

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Failed to submit report'
            );

        } finally {

            setSubmitting(false);

        }
    };


    const handleDelete = async () => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this report? This action cannot be undone.'
        );

        if (!confirmed) {
            return;
        }

        try {

            setDeleting(true);
            setError('');
            setSuccess('');

            await axios.delete(
                `/api/reports/${id}`,
                {
                    headers: {
                        ...getAuthHeader()
                    }
                }
            );

            navigate('/reports');

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Failed to delete report'
            );

            setDeleting(false);
        }
    };



    const handlePrint = () => {
        window.print();
    };


    if (loading) {

        return (
            <div className="report-detail-page">

                <div className="report-loading">

                    <div className="report-loading-icon">
                        🌿
                    </div>

                    <p>
                        Loading report...
                    </p>

                </div>

            </div>
        );
    }



    if (error && !report) {

        return (
            <div className="report-detail-page">

                <div className="report-error-page">

                    <div className="report-error-icon">
                        !
                    </div>

                    <h2>
                        Unable to load report
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate('/reports')}
                        className="secondary-report-button"
                    >
                        ← Back to Reports
                    </button>

                </div>

            </div>
        );
    }



    if (!report) {

        return (
            <div className="report-detail-page">

                <div className="report-error-page">

                    <div className="report-error-icon">
                        ?
                    </div>

                    <h2>
                        Report not found
                    </h2>

                    <p>
                        The requested report could not be found.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate('/reports')}
                        className="secondary-report-button"
                    >
                        ← Back to Reports
                    </button>

                </div>

            </div>
        );
    }


    const status =
        String(report.status || '').toUpperCase();


    return (

        <div className="report-detail-page">

            

            <div className="report-detail-header">

                <div>

                    <button
                        type="button"
                        className="back-report-button"
                        onClick={() => navigate('/reports')}
                    >
                        ← Back to Reports
                    </button>

                    <div className="report-header-label">
                        GREENTRACE ENVIRONMENTAL REPORT
                    </div>

                    <h1>
                        Footprint Report
                    </h1>

                    <p>
                        Detailed carbon footprint report for{' '}
                        {report.reportingYear}
                    </p>

                </div>

            </div>



            {success && (

                <div className="report-success-message">

                    <span className="message-icon">
                        ✓
                    </span>

                    <span>
                        {success}
                    </span>

                </div>

            )}



            {error && (

                <div className="report-error-message">

                    <span className="message-icon">
                        !
                    </span>

                    <span>
                        {error}
                    </span>

                </div>

            )}



            <div className="report-summary-grid">



                <div className="report-summary-card primary-report-card">

                    <div className="summary-card-icon">
                        🌿
                    </div>

                    <div>

                        <span>
                            Total CO₂ Emissions
                        </span>

                        <strong>
                            {Number(
                                report.totalKgCo2 || 0
                            ).toFixed(2)}
                        </strong>

                        <small>
                            kilograms CO₂
                        </small>

                    </div>

                </div>



                <div className="report-summary-card">

                    <div className="summary-card-icon year-icon">
                        📅
                    </div>

                    <div>

                        <span>
                            Reporting Year
                        </span>

                        <strong>
                            {report.reportingYear}
                        </strong>

                        <small>
                            Annual footprint
                        </small>

                    </div>

                </div>



                <div className="report-summary-card">

                    <div className="summary-card-icon status-icon">
                        ✓
                    </div>

                    <div>

                        <span>
                            Report Status
                        </span>

                        <strong className="report-status-value">
                            {getStatusText(report.status)}
                        </strong>

                        <small>
                            Current report status
                        </small>

                    </div>

                </div>

            </div>


            <div className="report-detail-grid">



                <div className="report-detail-card">

                    <div className="detail-card-header">

                        <div>

                            <h2>
                                Report Information
                            </h2>

                            <p>
                                General details about this report
                            </p>

                        </div>

                        <span className="detail-header-icon">
                            📋
                        </span>

                    </div>


                    <div className="report-info-list">


                        <div className="report-info-row">

                            <span>
                                Report ID
                            </span>

                            <strong>
                                #{report.id}
                            </strong>

                        </div>


                        <div className="report-info-row">

                            <span>
                                Organization
                            </span>

                            <strong>
                                {report.organization?.name ||
                                    'GreenTrace'}
                            </strong>

                        </div>


                        <div className="report-info-row">

                            <span>
                                Reporting Period
                            </span>

                            <strong>
                                {report.reportPeriod ||
                                    report.reportingYear}
                            </strong>

                        </div>


                        <div className="report-info-row">

                            <span>
                                Reporting Year
                            </span>

                            <strong>
                                {report.reportingYear}
                            </strong>

                        </div>


                        <div className="report-info-row">

                            <span>
                                Generated At
                            </span>

                            <strong>
                                {report.generatedAt
                                    ? new Date(
                                        report.generatedAt
                                    ).toLocaleString()
                                    : 'Not available'}
                            </strong>

                        </div>


                        <div className="report-info-row">

                            <span>
                                Status
                            </span>

                            <span
                                className={
                                    `report-status-badge ${status.toLowerCase()}`
                                }
                            >
                                {getStatusText(report.status)}
                            </span>

                        </div>

                    </div>

                </div>



                <div className="report-detail-card">

                    <div className="detail-card-header">

                        <div>

                            <h2>
                                Environmental Summary
                            </h2>

                            <p>
                                Carbon footprint overview
                            </p>

                        </div>

                        <span className="detail-header-icon">
                            🌍
                        </span>

                    </div>


                    <div className="environment-summary">

                        <div className="environment-icon">
                            🌱
                        </div>

                        <h3>
                            {Number(
                                report.totalKgCo2 || 0
                            ).toFixed(2)}
                            {' '}kg CO₂
                        </h3>

                        <p>
                            Total carbon dioxide emissions
                            recorded for the {report.reportingYear}
                            reporting period.
                        </p>

                    </div>

                </div>

            </div>


            <div className="report-actions-card">

                <div>

                    <h2>
                        Report Actions
                    </h2>

                    <p>
                        Manage or print this environmental report.
                    </p>

                </div>


                <div className="report-actions">



                    <button
                        type="button"
                        className="print-report-button"
                        onClick={handlePrint}
                    >
                        🖨 Print Report
                    </button>


                    {isAuditor && status === 'PENDING' && (

                        <button
                            type="button"
                            className="submit-report-button"
                            onClick={handleSubmit}
                            disabled={submitting}
                        >

                            {submitting
                                ? 'Submitting...'
                                : '✓ Submit Report'}

                        </button>

                    )}


                    {isGovernor && (

                        <button
                            type="button"
                            className="delete-report-button"
                            onClick={handleDelete}
                            disabled={deleting}
                        >

                            {deleting
                                ? 'Deleting...'
                                : '🗑 Delete Report'}

                        </button>

                    )}

                </div>

            </div>



            <div className="report-detail-footer">

                <span>
                    GreenTrace Environmental Platform
                </span>

                <span>
                    Report #{report.id}
                </span>

            </div>

        </div>
    );
}