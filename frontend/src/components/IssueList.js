import React from 'react';

function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString();
}

function IssueList({ issues, onEditIssue, onDeleteIssue }) {
  return (
    <div>
      <h2>Issues</h2>
      {issues.length === 0 ? (
        <p>No issues yet.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Effort (days)</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue._id}>
                <td>{issue.title}</td>
                <td>{issue.owner}</td>
                <td>{issue.status}</td>
                <td>{formatDate(issue.createdAt)}</td>
                <td>{issue.effort}</td>
                <td>{formatDate(issue.dueDate)}</td>
                <td>
                  <button onClick={() => onEditIssue(issue._id)}>Edit</button>{' '}
                  <button onClick={() => onDeleteIssue(issue._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default IssueList;
