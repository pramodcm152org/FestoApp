import React, { useState, useCallback } from 'react';
import { Course, CourseFilters, CreateCourseDto } from './types';
import { courseApi } from './services/courseApi';
import { useCourses, useCategories } from './hooks/useCourses';
import { CourseCard } from './components/CourseCard';
import { CourseModal } from './components/CourseModal';
import { CourseDetailModal } from './components/CourseDetailModal';
import { StatsBar } from './components/StatsBar';
import './App.css';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const App: React.FC = () => {
  const [filters, setFilters] = useState<Partial<CourseFilters>>({
    sortBy: 'createdAt',
    sortDir: 'desc',
  });
  const [searchInput, setSearchInput] = useState('');
  const [editingCourse, setEditingCourse] = useState<Course | null | undefined>(undefined);
  const [viewingCourse, setViewingCourse] = useState<Course | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const { courses, loading, error, refetch, loadMore, hasMore, loadingMore, total } = useCourses(filters);
  const categories = useCategories();

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const applySearch = useCallback(() => {
    setFilters(f => ({ ...f, search: searchInput || undefined }));
  }, [searchInput]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') applySearch();
  };

  const setFilter = (key: keyof CourseFilters, value: string) => {
    setFilters(f => ({ ...f, [key]: value || undefined }));
  };

  const handleSave = async (dto: CreateCourseDto) => {
    try {
      if (editingCourse) {
        await courseApi.update(editingCourse.id, dto);
        showToast('Course updated successfully');
      } else {
        await courseApi.create(dto);
        showToast('Course created successfully');
      }
      setEditingCourse(undefined);
      refetch();
    } catch {
      showToast('Failed to save course', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await courseApi.delete(id);
      setDeleteConfirm(null);
      showToast('Course deleted');
      refetch();
    } catch {
      showToast('Failed to delete course', 'error');
    }
  };

  const isModalOpen = editingCourse !== undefined;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="brand-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            <div>
              <h1 className="brand-name">Course App</h1>
              <p className="brand-tagline">Course Management</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setEditingCourse(null)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New course
          </button>
        </div>
      </header>

      <main className="app-main">
        <div>
          <h3>My course</h3>
          <div> In this page you can find all courses you have access to</div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              className="search-input"
              placeholder="Search courses, instructors…"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={applySearch}
            />
          </div>

          <select
            className="filter-select"
            value={filters.category ?? ''}
            onChange={e => setFilter('category', e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select
            className="filter-select"
            value={filters.level ?? ''}
            onChange={e => setFilter('level', e.target.value)}
          >
            <option value="">All levels</option>
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>

          <select
            className="filter-select"
            value={filters.sortBy ?? 'createdAt'}
            onChange={e => setFilter('sortBy', e.target.value)}
          >
            <option value="createdAt">Newest</option>
            <option value="rating">Top rated</option>
            <option value="enrolled">Most enrolled</option>
            <option value="price">Price</option>
            <option value="title">A–Z</option>
          </select>

          <div className="filter-count">
            {!loading && <span>{courses.length} course{courses.length !== 1 ? 's' : ''}</span>}
          </div>
        </div>

        {/* Content */}
        {error && (
          <div className="error-banner">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {loading ? (
          <div className="course-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="course-card-skeleton" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            <h3 className="empty-title">No courses found</h3>
            <p className="empty-sub">Try adjusting your filters or create a new course.</p>
            <button className="btn btn-primary" onClick={() => setEditingCourse(null)}>
              Create course
            </button>
          </div>
        ) : (
          <>
            <div className="course-grid">
              {courses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onEdit={c => setEditingCourse(c)}
                  onDelete={id => setDeleteConfirm(id)}
                  onView={c => setViewingCourse(c)}
                />
              ))}
            </div>
            {courses.length > 0 && (
              <div className="load-more-wrap">
                <div className="load-more-left">
                  <span className="load-more-info">{courses.length} of {total ?? '…'} results shown</span>
                </div>
                {hasMore && (
                  <button
                    className="btn btn-secondary"
                    onClick={loadMore}
                    disabled={loadingMore}
                  >
                    {loadingMore ? 'Loading more…' : 'Load more'}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <CourseModal
          course={editingCourse}
          categories={categories}
          onSave={handleSave}
          onClose={() => setEditingCourse(undefined)}
        />
      )}

      {/* Detail Modal */}
      {viewingCourse && (
        <CourseDetailModal
          course={viewingCourse}
          onClose={() => setViewingCourse(null)}
          onEdit={c => { setViewingCourse(null); setEditingCourse(c); }}
        />
      )}

      {/* Delete Confirm */}
      {deleteConfirm !== null && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">Delete course?</h3>
            <p className="modal-text">This action cannot be undone.</p>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success'
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          }
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default App;
