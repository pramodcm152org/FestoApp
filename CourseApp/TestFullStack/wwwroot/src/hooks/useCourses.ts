import { useState, useEffect, useCallback } from 'react';
import { Course, CourseFilters } from '../types';
import { courseApi } from '../services/courseApi';

export function useCourses(filters: Partial<CourseFilters>, initialLimit = 4) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState<number | undefined>(undefined);

  const fetchPage = useCallback(async (pageToFetch: number, replace = false) => {
    try {
      if (replace) {
        setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      const resp = await courseApi.getAll({ ...filters, page: pageToFetch, size: initialLimit });
      const items = resp.items ?? [];
      const totalCount = resp.total;

      if (replace) setCourses(items);
      else setCourses(prev => [...prev, ...items]);

      setHasMore(items.length === initialLimit);
      setTotal(totalCount);
      setPage(pageToFetch);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load courses');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [JSON.stringify(filters), initialLimit]); // eslint-disable-line

  useEffect(() => {
    // reset when filters change
    fetchPage(1, true);
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;
    fetchPage(page + 1, false);
  }, [page, hasMore, loadingMore, fetchPage]);

  const refetch = useCallback(() => { fetchPage(1, true); }, [fetchPage]);

  return { courses, loading, loadingMore, error, refetch, loadMore, hasMore, total };
}

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    courseApi.getCategories().then(setCategories).catch(console.error);
  }, []);

  return categories;
}
