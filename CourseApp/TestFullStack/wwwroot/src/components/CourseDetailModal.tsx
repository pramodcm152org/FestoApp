import React from 'react';
import { Course } from '../types';

interface Props {
  course: Course;
  onClose: () => void;
  onEdit: (course: Course) => void;
}

const LEVEL_COLORS: Record<string, string> = {
  Beginner: 'badge-green',
  Intermediate: 'badge-amber',
  Advanced: 'badge-coral',
};

export const CourseDetailModal: React.FC<Props> = ({ course, onClose, onEdit }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-detail" onClick={e => e.stopPropagation()}>
        <button className="modal-close modal-close-abs" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        {course.imageUrl && (
          <div className="detail-image-wrap">
            <img src={course.imageUrl} alt={course.title} className="detail-image" />
          </div>
        )}

        <div className="detail-body">
          <div className="detail-top">
            <p className="card-category">{course.category}</p>
            <div className="detail-badges">
              <span className={`badge ${LEVEL_COLORS[course.level] || 'badge-gray'}`}>{course.level}</span>
              {!course.isPublished && <span className="badge badge-draft">Draft</span>}
            </div>
          </div>

          <h2 className="detail-title">{course.title}</h2>
          <p className="detail-instructor">Taught by <strong>{course.instructor}</strong></p>
          <p className="detail-desc">{course.description}</p>

          <div className="detail-stats">
            <div className="stat-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>{course.durationHours} hours</span>
            </div>
            <div className="stat-chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span>{course.enrolledCount.toLocaleString()} enrolled</span>
            </div>
            {course.rating > 0 && (
              <div className="stat-chip stat-chip-gold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span>{course.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <div className="detail-footer">
            <div className="detail-price">
              {course.price === 0 ? (
                <span className="price-free">Free</span>
              ) : (
                <span className="price-value">${course.price.toFixed(2)}</span>
              )}
            </div>
            <div className="detail-actions">
              <button className="btn btn-secondary" onClick={onClose}>Close</button>
              <button className="btn btn-primary" onClick={() => { onClose(); onEdit(course); }}>
                Edit course
              </button>
            </div>
          </div>

          <p className="detail-date">
            Created {new Date(course.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  );
};
