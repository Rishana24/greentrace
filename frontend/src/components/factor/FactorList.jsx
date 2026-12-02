

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    fetchFactors,
    deleteFactor
} from '../../store/slices/factorSlice';

import FactorForm from './FactorForm';

export default function FactorList() {

    const dispatch = useDispatch();

    const { items, loading } = useSelector(
        (state) => state.factors
    );

    const [showForm, setShowForm] = useState(false);
    const [feedback, setFeedback] = useState('');

    const user = JSON.parse(
        localStorage.getItem('user') || 'null'
    );

    const isGovernor =
        user?.role === 'ROLE_SYSTEM_GOVERNOR';

    useEffect(() => {
        dispatch(fetchFactors());
    }, [dispatch]);

    const handleDelete = async (id) => {

        const result = await dispatch(
            deleteFactor(id)
        );

        if (deleteFactor.fulfilled.match(result)) {

            setFeedback(
                'EmissionFactor deleted successfully.'
            );

            dispatch(fetchFactors());

        } else {

            setFeedback(
                result.payload ||
                'Failed to delete emission factor.'
            );
        }
    };

    return (
        <div className="factor-container">

            <div className="factor-list-header">

                <div>
                    <h1>Emission Factors</h1>

                    <p className="page-subtitle">
                        Standard emission coefficients used to calculate
                        organizational carbon emissions.
                    </p>
                </div>

                {isGovernor && (
                    <button
                        type="button"
                        className="primary-button"
                        onClick={() => setShowForm(true)}
                    >
                        + New Factor
                    </button>
                )}

            </div>

            {feedback && (
                <p className="feedback-text">
                    {feedback}
                </p>
            )}

            {loading ? (

                <div className="loading-text">
                    Loading...
                </div>

            ) : !items || items.length === 0 ? (

                <div className="table-container">
                    <div className="empty-text">
                        No emission factors found.
                    </div>
                </div>

            ) : (

                <div className="factor-table-wrapper">

                    <table>

                        <thead>

                            <tr>

                                <th>Category</th>

                                <th>Activity Type</th>

                                <th>Unit</th>

                                <th>kg CO₂ per Unit</th>

                                <th>Effective Year</th>

                                {isGovernor && (
                                    <th>Actions</th>
                                )}

                            </tr>

                        </thead>

                        <tbody>

                            {items.map((factor) => (

                                <tr key={factor.id}>

                                    <td>
                                        {factor.category}
                                    </td>

                                    <td>
                                        <strong>
                                            {factor.activityType}
                                        </strong>
                                    </td>

                                    <td>
                                        {factor.unit || '-'}
                                    </td>

                                    <td>
                                        {Number(
                                            factor.kgCo2PerUnit ?? 0
                                        ).toFixed(2)}
                                    </td>

                                    <td>
                                        {factor.effectiveYear || '-'}
                                    </td>

                                    {isGovernor && (
                                        <td>

                                            <button
                                                type="button"
                                                className="delete-button"
                                                onClick={() =>
                                                    handleDelete(
                                                        factor.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>
                                    )}

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {isGovernor && showForm && (

                <FactorForm
                    onClose={() => {
                        setShowForm(false);
                        dispatch(fetchFactors());
                    }}
                />

            )}

        </div>
    );
}