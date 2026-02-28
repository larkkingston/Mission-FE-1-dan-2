import { useState, useEffect, useCallback } from 'react';
import { getKursus, getKursusById, addKursus, updateKursus, deleteKursus } from '../services/api/kursus';

export function useKursus(initialFilters = {}) {
  const [kursus, setKursus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  const fetchKursus = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getKursus(filters);
      setKursus(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchKursus();
  }, [fetchKursus]);

  const add = async (kursusBaru) => {
    try {
      const data = await addKursus(kursusBaru);
      setKursus(prev => [...prev, data]);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const update = async (id, updatedData) => {
    try {
      const data = await updateKursus(id, updatedData);
      setKursus(prev => prev.map(k => k.id === id ? data : k));
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const remove = async (id) => {
    try {
      await deleteKursus(id);
      setKursus(prev => prev.filter(k => k.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { kursus, loading, error, filters, setFilters, add, update, remove, refetch: fetchKursus };
}

export function useKursusById(id) {
  const [kursus, setKursus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await getKursusById(id);
        setKursus(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { kursus, loading, error };
}


