
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchActivities,
  deleteActivity
} from '../../store/slices/activitySlice';

import ActivityForm from './ActivityForm';

export default function ActivityList() {
  const dispatch = useDispatch();

  const {
    items = [],
    loading,
    totalPages = 1,
    number = 0,
    crudError
  } = useSelector((state) => state.activities);

  const user = useSelector((state) => state.auth?.user);

  const [page, setPage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [feedback, setFeedback] = useState('');


  const role = user?.role;

  const canLog = true;

  const canEditDelete =
    role === 'ROLE_SYSTEM_GOVERNOR';


  useEffect(() => {
    dispatch(fetchActivities({ page }));
  }, [dispatch, page]);


  const handleOpenCreate = () => {
    setEditingItem(null);
    setShowForm(true);
    setFeedback('');
  };

  const handleOpenEdit = (activity) => {
    setEditingItem(activity);
    setShowForm(true);
    setFeedback('');
  };


  const handleDelete = async (id) => {
    const result = await dispatch(
      deleteActivity(id)
    );

    if (deleteActivity.fulfilled.match(result)) {
      setFeedback(
        'CarbonActivity deleted successfully.'
      );

      dispatch(
        fetchActivities({ page })
      );
    }
  };

  

  const handleFormSuccess = (message) => {
    setFeedback(message);

    setShowForm(false);
    setEditingItem(null);

    dispatch(
      fetchActivities({ page })
    );
  };

  return (
    <div className="activity-list-page">


      <div className="activity-list-header">

        <div>
          <h1>Carbon Activities</h1>

          <p>
            Monitor and manage your organization's
            carbon-emission activities.
          </p>
        </div>


        {canLog && (
          <button
            type="button"
            onClick={handleOpenCreate}
          >
            + Log Activity
          </button>
        )}

      </div>


      {feedback && (
        <p className="feedback-text">
          {feedback}
        </p>
      )}


      {crudError && (
        <p
          className="error-text"
          role="alert"
        >
          {crudError}
        </p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (

        <div className="activity-table-wrapper">

          <table>

            <thead>
              <tr>
                <th>CO2 (kg)</th>
                <th>Source</th>
                <th>Date</th>

                {canEditDelete && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>

              {items.length > 0 ? (

                items.map((activity) => (

                  <tr key={activity?.id}>

                    <td>
                      {Number(
                        activity?.calculatedCo2 ?? 0
                      ).toFixed(2)}
                    </td>

                    <td>
                      {activity?.factor?.activityType || ''}
                    </td>

                    <td>
                      {activity?.recordDate || '-'}
                    </td>

                      {canEditDelete && (
        <td className="actions-cell">

          <button
            type="button"
            className="edit-btn"
            onClick={() =>
              handleOpenEdit(activity)
            }
          >
            Edit
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={() =>
              handleDelete(activity?.id)
            }
          >
            Delete
          </button>

        </td>
      )}
                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan={
                      canEditDelete ? 4 : 3
                    }
                  >
                    No activities found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      )}


      <div className="pagination">

        <button
          type="button"
          disabled={page === 0}
          onClick={() =>
            setPage((currentPage) =>
              Math.max(
                0,
                currentPage - 1
              )
            )
          }
        >
          Prev
        </button>

        <span>
          Page {number + 1} of {totalPages || 1}
        </span>

        <button
          type="button"
          disabled={
            page + 1 >=
            (totalPages || 1)
          }
          onClick={() =>
            setPage(
              (currentPage) =>
                currentPage + 1
            )
          }
        >
          Next
        </button>

      </div>


      {showForm && (
        <ActivityForm
          item={editingItem}

          onClose={() => {
            setShowForm(false);
            setEditingItem(null);
          }}

          onSuccess={handleFormSuccess}
        />
      )}

    </div>
  );
}