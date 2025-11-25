import React from 'react';

function IssueFilter({ filter, onFilterChange, onApplyFilter }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filter, [name]: value });
  };

  return (
    <div>
      <h2>Filter Issues</h2>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
        <div>
          <label>Status: </label>
          <select
            name="status"
            value={filter.status}
            onChange={handleChange}
          >
            <option value="">All</option>
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div>
          <label>Owner: </label>
          <input
            type="text"
            name="owner"
            value={filter.owner}
            onChange={handleChange}
            placeholder="Owner name"
          />
        </div>

        <button onClick={onApplyFilter}>Apply</button>
      </div>
    </div>
  );
}

export default IssueFilter;
