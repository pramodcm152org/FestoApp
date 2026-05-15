import { Course, CreateCourseDto, UpdateCourseDto, CourseStats, CourseFilters } from '../types';

const BASE_URL = '/api/courses';

function buildQuery(filters: Partial<CourseFilters>): string {
  const params = new URLSearchParams();
  if (filters.search)    params.set('q', filters.search);
  if (filters.category)  params.set('category', filters.category);
  if (filters.level)     params.set('level', filters.level);
  if (filters.sortBy)    params.set('sortBy', filters.sortBy);
  if (filters.sortDir)   params.set('sortDir', filters.sortDir);
  if (filters.published !== undefined) params.set('published', String(filters.published));
  if (filters.page !== undefined) params.set('page', String(filters.page));
  if (filters.size !== undefined) params.set('size', String(filters.size));
  else if (filters.limit !== undefined) params.set('limit', String(filters.limit));
  return params.toString() ? `?${params.toString()}` : '';
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const courseApi = {
  getAll: async (filters: Partial<CourseFilters> = {}): Promise<{ items: Course[]; total?: number; }> => {
    const res = await fetch(`${BASE_URL}${buildQuery(filters)}`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `HTTP ${res.status}`);
    }
    if (res.status === 204) return { items: [], total: 0 };
    const totalHeader = res.headers.get('X-Total-Count') || res.headers.get('x-total-count');
    const data = await res.json();
    if (Array.isArray(data)) {
      return { items: data, total: totalHeader ? Number(totalHeader) : undefined };
    }
    if (data && Array.isArray((data as any).items)) {
      return { items: (data as any).items, total: typeof (data as any).total === 'number' ? (data as any).total : (totalHeader ? Number(totalHeader) : undefined) };
    }
    return { items: [], total: totalHeader ? Number(totalHeader) : undefined };
  },


  getById: async (id: number): Promise<Course> => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return handleResponse<Course>(res);
  },

  getCategories: async (): Promise<string[]> => {
    const res = await fetch(`${BASE_URL}/categories`);
    return handleResponse<string[]>(res);
  },

  create: async (dto: CreateCourseDto): Promise<Course> => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    return handleResponse<Course>(res);
  },

  update: async (id: number, dto: UpdateCourseDto): Promise<Course> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    return handleResponse<Course>(res);
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    return handleResponse<void>(res);
  },
};
