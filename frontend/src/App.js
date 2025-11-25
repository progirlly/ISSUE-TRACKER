import React, { useEffect, useState } from 'react';
import IssueList from './components/IssueList';
import IssueForm from './components/IssueForm';
import IssueFilter from './components/IssueFilter';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState({ status: '', owner: '' });

  // Load issues from backend on mount
  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.status) params.append('status', filter.status);
      if (filter.owner) params.append('owner', filter.owner);

      const res = await fetch(`${API_BASE}/issues?${params.toString()}`);
      const data = await res.json();
      setIssues(data);
    } catch (err) {
      console.error('Failed to fetch issues', err);
    }
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleApplyFilter = () => {
    fetchIssues();
  };

  const handleAddIssue = async (issue) => {
    try {
      const res = await fetch(`${API_BASE}/issues`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issue),
      });
      const newIssue = await res.json();
      setIssues((prev) => [newIssue, ...prev]);
    } catch (err) {
      console.error('Failed to add issue', err);
    }
  };

  // Simple edit using window.prompt (to keep it short)
  const handleEditIssue = async (id) => {
    const issue = issues.find((i) => i._id === id);
    if (!issue) return;

    const newTitle = window.prompt('New title:', issue.title);
    if (newTitle == null) return;

    try {
      const res = await fetch(`${API_BASE}/issues/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...issue, title: newTitle }),
      });
      const updated = await res.json();
      setIssues((prev) => prev.map((i) => (i._id === id ? updated : i)));
    } catch (err) {
      console.error('Failed to update issue', err);
    }
  };

  const handleDeleteIssue = async (id) => {
    if (!window.confirm('Delete this issue?')) return;

    try {
      await fetch(`${API_BASE}/issues/${id}`, { method: 'DELETE' });
      setIssues((prev) => prev.filter((i) => i._id !== id));
    } catch (err) {
      console.error('Failed to delete issue', err);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '1rem' }}>
      <h1>Issue Tracker (MERN)</h1>

      <IssueFilter
        filter={filter}
        onFilterChange={handleFilterChange}
        onApplyFilter={handleApplyFilter}
      />

      <hr />

      <IssueForm onAddIssue={handleAddIssue} />

      <hr />

      <IssueList
        issues={issues}
        onEditIssue={handleEditIssue}
        onDeleteIssue={handleDeleteIssue}
      />
    </div>
  );
}

export default App;
