import React, { useState } from 'react';

export default function DepartmentList({ departments = [] }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [items, setItems] = useState(departments);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setItems((prev) => [...prev, { id: Date.now(), name }]);
    setName('');
    setShowAddForm(false);
  };

  return (
    <div className="department-list">
      <h2>Departments</h2>
      <ul>
        {items.map((dept) => (
          <li key={dept.id}>{dept.name}</li>
        ))}
      </ul>
      <button type="button" onClick={() => setShowAddForm(true)}>
        + Add Department
      </button>
      {showAddForm && (
        <form onSubmit={handleAdd}>
          <label htmlFor="deptName">Department Name</label>
          <input
            id="deptName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      )}
    </div>
  );
}