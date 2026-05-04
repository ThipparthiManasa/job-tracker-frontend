import React, { createContext, useContext, useState, useCallback } from 'react';
import { applicationService } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApplications = useCallback(async (status) => {
    setLoading(true);
    setError(null);
    try {
      const res = await applicationService.getAll(status);
      setApplications(res.data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await applicationService.getStats();
      setStats(res.data);
    } catch (e) {
      console.error('Failed to fetch stats', e);
    }
  }, []);

  const createApplication = async (data) => {
    const res = await applicationService.create(data);
    setApplications(prev => [res.data, ...prev]);
    fetchStats();
    return res.data;
  };

  const updateApplication = async (id, data) => {
    const res = await applicationService.update(id, data);
    setApplications(prev => prev.map(a => a.id === id ? res.data : a));
    fetchStats();
    return res.data;
  };

  const deleteApplication = async (id) => {
    await applicationService.delete(id);
    setApplications(prev => prev.filter(a => a.id !== id));
    fetchStats();
  };

  const analyzeApplication = async (id) => {
    const res = await applicationService.analyze(id);
    setApplications(prev => prev.map(a => a.id === id ? res.data : a));
    return res.data;
  };

  return (
    <AppContext.Provider value={{
      applications, stats, loading, error,
      fetchApplications, fetchStats,
      createApplication, updateApplication,
      deleteApplication, analyzeApplication,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
