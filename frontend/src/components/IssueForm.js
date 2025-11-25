import React, { useState } from 'react';

const initialState = {
  title: '',
  owner: '',
  status: 'New',
  effort: '',
  dueDate: '',
};

function IssueForm({ onAddIssue }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newIssue = {
      title: form.title,
      owner: form.owner,
      status: form.status,
      effort: form.effort ? Number(form.effort) : 0,
      dueDate: form.dueDate || null,
    };

    onAddIssue(newIssue);
    setForm(initialState);
  };

  return (
    <div>
      <h2>Add New Issue</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <label>Title: </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Owner: </label>
          <input
            name="owner"
            value={form.owner}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Status: </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div>
          <label>Effort (days): </label>
          <input
            type="number"
            name="effort"
            value={form.effort}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div>
          <label>Due Date: </label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Add Issue</button>
      </form>
    </div>
  );
}

export default IssueForm;
