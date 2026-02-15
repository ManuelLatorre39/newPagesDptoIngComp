import { useState, useEffect, useCallback } from 'react';
import { fetchSubject } from '@/services/api';

/**
 * Hook custom para obtener y gestionar los datos de una materia.
 * @param {string} subjectId - ID de la materia
 * @returns {{ data, loading, error, refetch, updateData }}
 */
export function useSubjectData(subjectId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    if (!subjectId) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const result = await fetchSubject(subjectId);
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [subjectId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /**
   * Actualiza los datos localmente sin hacer fetch.
   * Útil para reflejar ediciones del admin antes de guardar.
   */
  const updateData = useCallback((updater) => {
    setData((prev) => {
      if (typeof updater === 'function') return updater(prev);
      return updater;
    });
  }, []);

  return {
    data,
    loading,
    error,
    refetch: loadData,
    updateData,
  };
}
