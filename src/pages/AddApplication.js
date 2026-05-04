import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, Button, Input, Textarea, Spinner } from '../components/UI';

export default function AddApplication() {
  const { createApplication } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    companyName: '', jobTitle: '', jobUrl: '', location: '',
    salaryRange: '', jobDescription: '', resumeText: '', notes: '',
  });

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.companyName || !form.jobTitle) {
      setError('Company name and job title are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const created = await createApplication(form);
      navigate(`/applications/${created.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add Application</h1>
        <p className="text-gray-500 text-sm mt-1">
          Fill in the job description and your resume to get an instant AI fit score.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Job Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Company Name *" placeholder="e.g. Google" value={form.companyName} onChange={set('companyName')} required />
            <Input label="Job Title *" placeholder="e.g. Senior Software Engineer" value={form.jobTitle} onChange={set('jobTitle')} required />
            <Input label="Location" placeholder="e.g. Austin, TX / Remote" value={form.location} onChange={set('location')} />
            <Input label="Salary Range" placeholder="e.g. $140k - $180k" value={form.salaryRange} onChange={set('salaryRange')} />
            <div className="sm:col-span-2">
              <Input label="Job Posting URL" placeholder="https://..." value={form.jobUrl} onChange={set('jobUrl')} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-800 mb-1">Job Description</h2>
          <p className="text-xs text-gray-500 mb-4">Paste the full job description for accurate AI analysis.</p>
          <Textarea
            placeholder="Paste the full job description here..."
            value={form.jobDescription}
            onChange={set('jobDescription')}
            rows={10}
          />
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-800 mb-1">Your Resume</h2>
          <p className="text-xs text-gray-500 mb-4">Paste your resume as plain text. The AI will compare it to the job description.</p>
          <Textarea
            placeholder="Paste your resume text here..."
            value={form.resumeText}
            onChange={set('resumeText')}
            rows={12}
          />
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Notes</h2>
          <Textarea
            placeholder="Referral from someone? Anything to remember about this role?"
            value={form.notes}
            onChange={set('notes')}
            rows={3}
          />
        </Card>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>
        )}

        <div className="flex items-center justify-between">
          <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" loading={loading} disabled={loading}>
            {loading ? 'Saving & Analyzing...' : (form.jobDescription && form.resumeText ? '✨ Save & Analyze' : 'Save Application')}
          </Button>
        </div>

        {form.jobDescription && form.resumeText && (
          <p className="text-center text-xs text-gray-500">
            Claude AI will analyze your resume fit automatically when you save.
          </p>
        )}
      </form>
    </div>
  );
}
