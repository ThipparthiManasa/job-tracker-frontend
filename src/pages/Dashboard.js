import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, ScoreBadge, StatusBadge, Button } from '../components/UI';

function StatCard({ label, value, color = 'text-gray-800', bg = 'bg-white' }) {
  return (
    <Card className={`p-5 ${bg}`}>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value ?? '—'}</p>
    </Card>
  );
}

export default function Dashboard() {
  const { stats, applications, fetchStats, fetchApplications } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
    fetchApplications();
  }, [fetchStats, fetchApplications]);

  const recent = applications.slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Track your job search progress</p>
        </div>
        <Button onClick={() => navigate('/add')}>+ Add Application</Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applications" value={stats?.total} color="text-indigo-600" />
        <StatCard label="Active (Applied)" value={stats?.applied} color="text-blue-600" />
        <StatCard label="Interviews" value={stats?.interview} color="text-purple-600" />
        <StatCard label="Offers" value={stats?.offer} color="text-green-600" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Saved" value={stats?.saved} />
        <StatCard label="Phone Screen" value={stats?.phoneScreen} color="text-yellow-600" />
        <StatCard label="Rejected" value={stats?.rejected} color="text-red-600" />
        <StatCard label="Avg. Fit Score" value={stats?.averageFitScore ? `${stats.averageFitScore}%` : '—'} color="text-indigo-600" />
      </div>

      {/* Pipeline Visual */}
      {stats && (
        <Card className="p-6 mb-8">
          <h2 className="font-semibold text-gray-800 mb-4">Application Pipeline</h2>
          <div className="flex items-end gap-3 h-24">
            {[
              { label: 'Saved', value: stats.saved },
              { label: 'Applied', value: stats.applied },
              { label: 'Phone', value: stats.phoneScreen },
              { label: 'Interview', value: stats.interview },
              { label: 'Offer', value: stats.offer },
            ].map(({ label, value }) => {
              const max = Math.max(stats.saved, stats.applied, stats.phoneScreen, stats.interview, stats.offer, 1);
              const height = Math.max((value / max) * 80, 4);
              return (
                <div key={label} className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-xs font-medium text-gray-600">{value}</span>
                  <div className="w-full bg-indigo-500 rounded-t" style={{ height }} />
                  <span className="text-xs text-gray-500">{label}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Recent Applications */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">Recent Applications</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/applications')}>View all →</Button>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No applications yet. Add your first one!</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {recent.map(app => (
              <div
                key={app.id}
                className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 -mx-6 px-6 transition-colors"
                onClick={() => navigate(`/applications/${app.id}`)}
              >
                <div>
                  <p className="font-medium text-gray-800">{app.companyName}</p>
                  <p className="text-sm text-gray-500">{app.jobTitle}</p>
                </div>
                <div className="flex items-center gap-4">
                  <ScoreBadge score={app.fitScore} />
                  <StatusBadge status={app.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
