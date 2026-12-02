import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

import {
    createActivity,
    updateActivity
} from '../../store/slices/activitySlice';

import { getAuthHeader } from '../../utils/auth';

export default function ActivityForm({
    item,
    onClose,
    onSuccess
}) {

    const dispatch = useDispatch();

    const crudError = useSelector(
        (state) => state.activities?.crudError
    );

    const [factors, setFactors] = useState([]);

    const [factorId, setFactorId] = useState(
        item?.factor?.id || ''
    );

    const [quantity, setQuantity] = useState(
        item?.quantity ?? ''
    );

    const [recordDate, setRecordDate] = useState(
        item?.recordDate || ''
    );

    const [notes, setNotes] = useState(
        item?.notes || ''
    );

    const [loadingFactors, setLoadingFactors] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);



    useEffect(() => {

        const user =
            JSON.parse(
                localStorage.getItem('user') || 'null'
            );

        const token = user?.token;

        if (!token) {
            return;
        }

        const loadFactors = async () => {

            setLoadingFactors(true);

            try {

                const response = await axios.get(
                    '/api/factors',
                    {
                        headers: {
                            ...getAuthHeader()
                        }
                    }
                );

                const data = response.data;

                if (Array.isArray(data?.content)) {

                    setFactors(data.content);

                } else if (Array.isArray(data)) {

                    setFactors(data);

                } else {

                    setFactors([]);
                }

            } catch (error) {

                setFactors([]);

            } finally {

                setLoadingFactors(false);
            }
        };

        loadFactors();

    }, []);



    const handleSubmit = async (e) => {

        e.preventDefault();

        setSubmitting(true);

        const activityData = {
            factorId: Number(factorId),
            quantity: Number(quantity),
            recordDate,
            notes
        };


        try {

            if (item?.id) {

                const result = await dispatch(
                    updateActivity({
                        id: item.id,
                        activityData
                    })
                );

                if (
                    updateActivity.fulfilled.match(result)
                ) {

                    onSuccess(
                        'CarbonActivity updated successfully.'
                    );
                }

            } else {

                const result = await dispatch(
                    createActivity(activityData)
                );

                if (
                    createActivity.fulfilled.match(result)
                ) {

                    onSuccess(
                        'CarbonActivity created successfully.'
                    );
                }
            }

        } finally {

            setSubmitting(false);
        }
    };


    return (
        <div className="modal-overlay">

            <div className="modal">

                <h2>
                    {item
                        ? 'Edit Carbon Activity'
                        : 'Log Carbon Activity'}
                </h2>


                <form onSubmit={handleSubmit}>

                    

                    <div className="form-group">

                        <label htmlFor="factorId">
                            Emission Factor
                        </label>

                        <select
                            id="factorId"
                            value={factorId}
                            onChange={(e) =>
                                setFactorId(
                                    e.target.value
                                )
                            }
                            required
                        >

                            <option value="">
                                {loadingFactors
                                    ? 'Loading factors...'
                                    : 'Select emission factor'}
                            </option>

                            {factors.map((factor) => (

                                <option
                                    key={factor.id}
                                    value={factor.id}
                                >
                                    {factor.activityType}
                                </option>

                            ))}

                        </select>

                    </div>



                    <div className="form-group">

                        <label htmlFor="quantity">
                            Quantity
                        </label>

                        <input
                            id="quantity"
                            type="number"
                            step="any"
                            value={quantity}
                            onChange={(e) =>
                                setQuantity(
                                    e.target.value
                                )
                            }
                            required
                        />

                    </div>



                    <div className="form-group">

                        <label htmlFor="recordDate">
                            Record Date
                        </label>

                        <input
                            id="recordDate"
                            type="date"
                            value={recordDate}
                            onChange={(e) =>
                                setRecordDate(
                                    e.target.value
                                )
                            }
                            required
                        />

                    </div>



                    <div className="form-group">

                        <label htmlFor="notes">
                            Notes
                        </label>

                        <textarea
                            id="notes"
                            value={notes}
                            onChange={(e) =>
                                setNotes(
                                    e.target.value
                                )
                        }
                        />

                    </div>



                    {crudError && (
                        <p
                            className="error-text"
                            role="alert"
                        >
                            {crudError}
                        </p>
                    )}



                    <div className="form-actions">

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Saving...'
                                : item
                                    ? 'Update Activity'
                                    : 'Save Activity'}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}