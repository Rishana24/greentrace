

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';

import { fetchReports } from '../../store/slices/reportSlice';
import { getAuthHeader } from '../../utils/auth';

export default function ReportList() {

    const dispatch = useDispatch();

    const {
        items,
        loading,
        error
    } = useSelector((state) => state.reports);

    const [newReportYear, setNewReportYear] =
        useState(new Date().getFullYear());

    const [generating, setGenerating] =
        useState(false);

    const [generateMessage, setGenerateMessage] =
        useState('');

    const [generateError, setGenerateError] =
        useState('');

    const user = JSON.parse(
        localStorage.getItem('user') || 'null'
    );

    const isAuditor =
        user?.role === 'ROLE_ENVIRONMENTAL_AUDITOR';

    useEffect(() => {
        dispatch(fetchReports());
    }, [dispatch]);

    const handleGenerate = async () => {

        setGenerating(true);
        setGenerateMessage('');
        setGenerateError('');

        try {

            await axios.post(
                '/api/reports/generate',
                null,
                {
                    params: {
                        year: Number(newReportYear)
                    },
                    headers: {
                        ...getAuthHeader()
                    }
                }
            );

            setGenerateMessage(
                'Report generated successfully.'
            );

            dispatch(fetchReports());

        } catch (err) {

            setGenerateError(
                err.response?.data?.message ||
                'Failed to generate report.'
            );

        } finally {

            setGenerating(false);

        }
    };

    if (loading) {

        return (
            <div className="report-list-page">
                <div className="loading-text">
                    Loading...
                </div>
            </div>
        );

    }

    return (

        <div className="report-list-page">

            <div className="report-header">

                <div>

                    <h1>
                        Environmental Reports
                    </h1>

                    <p className="report-subtitle">
                        Monitor your organization's carbon footprint
                        reports and reporting status.
                    </p>

                </div>

            </div>

            {isAuditor && (

                <div className="report-generate-section">

                    <div>

                        <label htmlFor="reportYear">
                            Report Year
                        </label>

                        <input
                            id="reportYear"
                            type="number"
                            value={newReportYear}
                            onChange={(e) =>
                                setNewReportYear(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <button
                        type="button"
                        className="generate-button"
                        onClick={handleGenerate}
                        disabled={generating}
                    >
                        {generating
                            ? 'Generating...'
                            : '+ Generate Report'}
                    </button>

                </div>

            )}

            {generateMessage && (
                <p className="success-text">
                    {generateMessage}
                </p>
            )}

            {generateError && (
                <p className="error-text">
                    {generateError}
                </p>
            )}

            {error && (
                <p className="error-text">
                    {error}
                </p>
            )}

            {!items || items.length === 0 ? (

                <div className="report-card">
                    <div className="empty-text">
                        No reports found.
                    </div>
                </div>

            ) : (

                items.map((report) => {

                    const status =
                        String(report.status || '')
                            .trim()
                            .toUpperCase();

                    return (

                        <div
                            className="report-card"
                            key={report.id}
                        >

                            <div className="report-card-header">

                                <div>

                                    <div className="report-year">
                                        {report.reportingYear}
                                    </div>

                                    <div className="report-total">
                                        {Number(
                                            report.totalKgCo2 ?? 0
                                        ).toFixed(2)} kg CO₂
                                    </div>

                                    <div className="report-total-label">
                                        Total Carbon Emissions
                                    </div>

                                </div>

                                <div>

                                    <span
                                        className={`status-badge ${
                                            status.toLowerCase()
                                        }`}
                                    >
                                        {status}
                                    </span>

                                </div>

                            </div>

                            <div
                                style={{
                                    marginTop: '20px',
                                    display: 'flex',
                                    justifyContent: 'flex-end'
                                }}
                            >

                                <Link
                                    to={`/reports/${report.id}`}
                                    className="secondary-button"
                                    style={{
                                        textDecoration: 'none'
                                    }}
                                >
                                    View Report →
                                </Link>

                            </div>

                        </div>

                    );

                })

            )}

        </div>
    );
}