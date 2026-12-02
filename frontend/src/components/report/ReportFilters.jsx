
import React from 'react';

export default function ReportFilters({
    period,
    status,
    onFilterChange
}) {

    const handlePeriodChange = (event) => {

        onFilterChange({
            period: event.target.value,
            status
        });
    };

    const handleStatusChange = (event) => {

        onFilterChange({
            period,
            status: event.target.value
        });
    };

    return (
        <div className="report-filters">

            <div className="form-group">

                <label htmlFor="period">
                    Period
                </label>

                <select
                    id="period"
                    value={period}
                    onChange={handlePeriodChange}
                >
                    <option value="">
                        All Periods
                    </option>

                    <option value="2024">
                        2024
                    </option>

                    <option value="2025">
                        2025
                    </option>

                    <option value="2026">
                        2026
                    </option>
                </select>

            </div>

            <div className="form-group">

                <label htmlFor="status">
                    Status
                </label>

                <select
                    id="status"
                    value={status}
                    onChange={handleStatusChange}
                >

                    <option value="">
                        All Statuses
                    </option>

                    <option value="PENDING">
                        Pending
                    </option>

                    <option value="SUBMITTED">
                        Submitted
                    </option>

                    <option value="ARCHIVED">
                        Archived
                    </option>

                </select>

            </div>

        </div>
    );
}