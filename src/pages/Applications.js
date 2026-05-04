import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, StatusBadge, ScoreBadge, ScoreBar, Button, Select, EmptyState, Spinner } from '../components/UI';
import { STATUS_CONFIG } from '../components/UI';

export default function Applications() {
  const { applications, loading, fetchApplications, deleteApplication } = useApp();
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchApplications(filter || undefined); }, [filter]);

  const filtered = applications.filter(a =>
    !search ||
    a.companyName.toLowerCase().includes(search.toLowerCase()) ||
    a.jobTitle.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this application?')) return;
    setDeleting(id);
    try { await deleteApplication(id); }
    finally { setDeleting(null); }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
        <Button onClick={() => navigate('/add')}>+ Add Application</Button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search company or role..."
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <Select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <option key={key} value={key}>{cfg.label}</option>
          ))}
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No applications found"
          description={filter ? "Try a different filter." : "Start tracking your job applications today."}
          action={<Button onClick={() => navigate('/add')}>Add Your First Application</Button>}
        />
      ) : (
        <div className="grid gap-4">
          {filtered.map(app => (
            <Card
              key={app.id}
              className="p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(`/applications/${app.id}`)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">{app.companyName}</h3>
                    <StatusBadge status={app.status} />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{app.jobTitle}</p>
                  {app.location && <p className="text-xs text-gray-400">📍 {app.location}</p>}
                </div>
                <div className="text-right flex-shrink-0 w-28">
                  <ScoreBadge score={app.fitScore} />
                  {app.fitScore != null && <ScoreBar score={app.fitScore} />}
                </div>
              </div>
              {app.fitSummary && (
                <p className="text-xs text-gray-500 mt-3 line-clamp-2 border-t border-gray-100 pt-2">{app.fitSummary}</p>
              )}
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-gray-400">
                  {new Date(app.createdAt).toLocaleDateString()}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={e => handleDelete(e, app.id)}
                  loading={deleting === app.id}
                  className="text-red-500 hover:bg-red-50"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
