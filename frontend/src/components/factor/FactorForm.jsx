import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createFactor } from '../../store/slices/factorSlice';

export default function FactorForm({ onClose }) {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.factors.error);

  const [category, setCategory] = useState('');
  const [activityType, setActivityType] = useState('');
  const [unit, setUnit] = useState('');
  const [kgCo2PerUnit, setKgCo2PerUnit] = useState('');
  const [effectiveYear, setEffectiveYear] = useState(new Date().getFullYear());

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(
      createFactor({
        category,
        activityType,
        unit,
        kgCo2PerUnit: Number(kgCo2PerUnit),
        effectiveYear: Number(effectiveYear)
      })
    );
    if (createFactor.fulfilled.match(result)) {
      onClose?.();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>New Emission Factor</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input
              id="category"
              type="text"
              placeholder="Category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="activityType">Activity Type</label>
            <input
              id="activityType"
              type="text"
              placeholder="Activity Type"
              required
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="unit">Unit</label>
            <input
              id="unit"
              type="text"
              placeholder="e.g. kWh, litre, kg"
              required
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="kgCo2PerUnit">kgCO2 per Unit</label>
            <input
              id="kgCo2PerUnit"
              type="number"
              step="0.01"
              placeholder="kgCO2 per Unit"
              required
              value={kgCo2PerUnit}
              onChange={(e) => setKgCo2PerUnit(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="effectiveYear">Effective Year</label>
            <input
              id="effectiveYear"
              type="number"
              required
              value={effectiveYear}
              onChange={(e) => setEffectiveYear(e.target.value)}
            />
          </div>
          {error && <p className="error-text">{error}</p>}
          <div className="form-actions">
            <button type="submit">Save Factor</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}