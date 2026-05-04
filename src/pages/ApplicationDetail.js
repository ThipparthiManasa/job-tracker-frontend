import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { applicationService } from '../services/api';
import { useApp } from '../context/AppContext';
import { Card, StatusBadge, ScoreBadge, ScoreBar, Button, Select, Spinner } from '../components/UI';
import { STATUS_CONFIG } from '../components/UI';

function AnalysisSection({ app, onReanalyze, analyzing }) {
  if (!app.fitScore && !analyzing) {
    return (
      <Card className="p-6">
        <h2 className="font-semibold text-gray-800 mb-2">AI Analysis</h2>
        <p className="text-sm text-gray-500 mb-4">
          {!app.jobDescription || !app.resumeText
            ? 'Add a job description and resume to enable AI analysis.'
            : 'No analysis yet.'}
        </p>
        {app.jobDescription && app.resumeText && (
          <Button onClick={onReanalyze} loading={analyzing}>✨ Run AI Analysis</Button>
        )}
      </Card>
    );
  }

  if (analyzing) {
    return (
      <Card className="p-6 flex items-center gap-3">
        <Spinner />
        <span className="text-sm text-gray-600">Claude is analyzing your resume fit...</span>
      </Card>
    );
  }

  const strengths = app.strengths?.split('|').map(s => s.trim()).filter(Boolean) || [];
  const suggestions = app.suggestedEdits?.split('|').map(s => s.trim()).filter(Boolean) || [];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800">AI Fit Analysis</h2>
        <Button variant="ghost" size="sm" onClick={onReanalyze} loading={analyzing}>↺ Re-analyze</Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <ScoreBadge score={app.fitScore} />
        <div className="flex-1">
          <ScoreBar score={app.fitScore} />
          <p className="text-xs text-gray-400 mt-1">
            {app.fitScore >= 80 ? 'Excellent match' : app.fitScore >= 60 ? 'Good match' : app.fitScore >= 40 ? 'Partial match' : 'Low match'}
          </p>
        </div>
      </div>

      {app.fitSummary && (
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-700 mb-1">Summary</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{app.fitSummary}</p>
        </div>
      )}

      {strengths.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-700 mb-2">✅ Strengths</h3>
          <ul className="space-y-1">
            {strengths.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-green-500 flex-shrink-0">•</span>{s}</li>)}
          </ul>
        </div>
      )}

      {app.missingKeywords && (
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-700 mb-2">⚠️ Missing Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {app.missingKeywords.split(',').map(k => k.trim()).filter(Boolean).map((kw, i) => (
              <span key={i} className="bg-red-50 text-red-700 text-xs px-2 py-1 rounded-full border border-red-200">{kw}</span>
            ))}
          </div>
        </div>
      )}

      {suggestions.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">💡 Suggested Edits</h3>
          <ul className="space-y-2">
            {suggestions.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-indigo-400 flex-shrink-0">→</span>{s}</li>)}
          </ul>
        </div>
      )}
    </Card>
  );
}

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateApplication, analyzeApplication, deleteApplication } = useApp();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationService.getById(id)
      .then(res => setApp(res.data))
      .catch(() => setError('Application not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (e) => {
    const status = e.target.value;
    setSaving(true);
    try {
      const updated = await updateApplication(id, { status });
      setApp(updated);
    } finally { setSaving(false); }
  };

  const handleReanalyze = async () => {
    setAnalyzing(true);
    try {
      const updated = await analyzeApplication(id);
      setApp(updated);
    } catch (err) {
      setError(err.message);
    } finally { setAnalyzing(false); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this application?')) return;
    await deleteApplication(id);
    navigate('/applications');
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;
  if (error) return <div className="max-w-3xl mx-auto px-6 py-8 text-red-600">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Button variant="ghost" size="sm" onClick={() => navigate('/applications')}>← Back</Button>
      </div>

      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{app.companyName}</h1>
          <p className="text-gray-600">{app.jobTitle}</p>
          {app.location && <p className="text-sm text-gray-400 mt-1">📍 {app.location}</p>}
          {app.salaryRange && <p className="text-sm text-gray-400">💰 {app.salaryRange}</p>}
          {app.jobUrl && (
            <a href={app.jobUrl} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 underline mt-1 inline-block">
              View Job Posting ↗
            </a>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Select value={app.status} onChange={handleStatusChange} disabled={saving}>
            {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
              <option key={key} value={key}>{cfg.label}</option>
            ))}
          </Select>
          <Button variant="danger" size="sm" onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <AnalysisSection app={app} onReanalyze={handleReanalyze} analyzing={analyzing} />

        {app.notes && (
          <Card className="p-6">
            <h2 className="font-semibold text-gray-800 mb-2">Notes</h2>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{app.notes}</p>
          </Card>
        )}

        {app.jobDescription && (
          <Card className="p-6">
            <h2 className="font-semibold text-gray-800 mb-2">Job Description</h2>
            <p className="text-sm text-gray-600 whitespace-pre-wrap line-clamp-6">{app.jobDescription}</p>
          </Card>
        )}

        <div className="text-xs text-gray-400 text-center">
          Added {new Date(app.createdAt).toLocaleDateString()} · Last updated {new Date(app.updatedAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
