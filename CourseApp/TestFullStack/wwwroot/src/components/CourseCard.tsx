import React from 'react';
import { Course } from '../types';

interface Props {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: number) => void;
  onView: (course: Course) => void;
}

const LEVEL_COLORS: Record<string, string> = {
  Beginner: 'badge-green',
  Intermediate: 'badge-amber',
  Advanced: 'badge-coral',
};

export const CourseCard: React.FC<Props> = ({ course, onEdit, onDelete, onView }) => {
  const stars = Math.round(course.rating * 2) / 2;

  return (
    <div className="course-card" onClick={() => onView(course)}>
      <div className="card-image-wrap">
        {course.imageUrl ? (
          <img src={course.imageUrl} alt={course.title} className="card-image" />
        ) : (
          <div className="card-image-placeholder">
            <span className="placeholder-icon">📚</span>
          </div>
        )}
        <div className="card-badges">
          <span className={`badge ${LEVEL_COLORS[course.level] || 'badge-gray'}`}>
            {course.level}
          </span>
          {!course.isPublished && (
            <span className="badge badge-draft">Draft</span>
          )}
        </div>
      </div>

      <div className="card-body">
        <p className="card-category">{course.category}</p>
        <h3 className="card-title">{course.title}</h3>
        <p className="card-instructor">by {course.instructor}</p>
        <p className="card-desc">{course.description}</p>

        <div className="card-meta">
          <span className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {course.durationHours}h
          </span>
          <span className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            {course.enrolledCount.toLocaleString()}
          </span>
          <span className="meta-item rating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            {course.rating > 0 ? course.rating.toFixed(1) : '—'}
          </span>
        </div>

        <div className="card-footer">
          <span className="card-price">
            {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
          </span>
          <div className="card-actions" onClick={e => e.stopPropagation()}>
            <button
              className="btn-icon"
              title="Edit"
              onClick={() => onEdit(course)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button
              className="btn-icon btn-icon-danger"
              title="Delete"
              onClick={() => onDelete(course.id)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
