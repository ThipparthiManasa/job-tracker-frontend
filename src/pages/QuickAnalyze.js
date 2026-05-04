import React, { useState } from 'react';
import { applicationService } from '../services/api';
import { Card, Button, Textarea, ScoreBadge, ScoreBar } from '../components/UI';

export default function QuickAnalyze() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription.trim() || !resumeText.trim()) {
      setError('Both job description and resume text are required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await applicationService.quickAnalyze({ jobDescription, resumeText });
      setResult(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const strengths = result?.strengths?.split('|').map(s => s.trim()).filter(Boolean) || [];
  const suggestions = result?.suggestedEdits?.split('|').map(s => s.trim()).filter(Boolean) || [];

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Quick Analyze</h1>
        <p className="text-gray-500 text-sm mt-1">
          Paste a job description and your resume — get an AI fit score instantly without saving.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Job Description</h2>
          <Textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            rows={14}
          />
        </Card>
        <Card className="p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Your Resume</h2>
          <Textarea
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            rows={14}
          />
        </Card>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-4">{error}</div>
      )}

      <div className="flex justify-center mb-8">
        <Button size="lg" onClick={handleAnalyze} loading={loading}>
          {loading ? 'Claude is analyzing...' : '✨ Analyze Fit'}
        </Button>
      </div>

      {result && (
        <Card className="p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Analysis Results</h2>

          <div className="flex items-center gap-4 mb-6">
            <ScoreBadge score={result.fitScore} />
            <div className="flex-1">
              <ScoreBar score={result.fitScore} />
              <p className="text-xs text-gray-400 mt-1">
                {result.fitScore >= 80 ? 'Excellent match' : result.fitScore >= 60 ? 'Good match' : result.fitScore >= 40 ? 'Partial match' : 'Low match — significant gaps'}
              </p>
            </div>
          </div>

          {result.fitSummary && (
            <div className="mb-5 bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-700 leading-relaxed">{result.fitSummary}</p>
            </div>
          )}

          {strengths.length > 0 && (
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">✅ Strengths</h3>
              <ul className="space-y-1">
                {strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-green-500 flex-shrink-0">•</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.missingKeywords && (
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">⚠️ Missing Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.split(',').map(k => k.trim()).filter(Boolean).map((kw, i) => (
                  <span key={i} className="bg-red-50 text-red-700 text-xs px-2 py-1 rounded-full border border-red-200">{kw}</span>
                ))}
              </div>
            </div>
          )}

          {suggestions.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">💡 Suggested Resume Edits</h3>
              <ul className="space-y-2">
                {suggestions.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-indigo-400 flex-shrink-0">→</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
