import React, { useState, useEffect } from 'react';
import { Course, CreateCourseDto } from '../types';

interface Props {
  course?: Course | null;
  categories: string[];
  onSave: (dto: CreateCourseDto) => Promise<void>;
  onClose: () => void;
}

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const DEFAULT_FORM: CreateCourseDto = {
  title: '',
  description: '',
  instructor: '',
  category: '',
  level: 'Beginner',
  durationHours: 1,
  price: 0,
  imageUrl: '',
  isPublished: false,
};

export const CourseModal: React.FC<Props> = ({ course, categories, onSave, onClose }) => {
  const [form, setForm] = useState<CreateCourseDto>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CreateCourseDto, string>>>({});

  useEffect(() => {
    if (course) {
      setForm({
        title: course.title,
        description: course.description,
        instructor: course.instructor,
        category: course.category,
        level: course.level,
        durationHours: course.durationHours,
        price: course.price,
        imageUrl: course.imageUrl,
        isPublished: course.isPublished,
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});
  }, [course]);

  const set = (key: keyof CreateCourseDto, value: string | number | boolean) =>
    setForm(f => ({ ...f, [key]: value }));

  const validate = (): boolean => {
    const e: Partial<Record<keyof CreateCourseDto, string>> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.instructor.trim()) e.instructor = 'Instructor is required';
    if (!form.category.trim()) e.category = 'Category is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (form.durationHours < 1) e.durationHours = 'Duration must be at least 1 hour';
    if (form.price < 0) e.price = 'Price cannot be negative';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  const allCategories = Array.from(new Set([...categories, form.category].filter(Boolean)));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{course ? 'Edit course' : 'New course'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                className={`form-input ${errors.title ? 'input-error' : ''}`}
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="e.g. Complete Python Bootcamp"
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Instructor</label>
              <input
                className={`form-input ${errors.instructor ? 'input-error' : ''}`}
                value={form.instructor}
                onChange={e => set('instructor', e.target.value)}
                placeholder="e.g. Jane Doe"
              />
              {errors.instructor && <p className="form-error">{errors.instructor}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className={`form-input form-textarea ${errors.description ? 'input-error' : ''}`}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Describe what students will learn..."
              rows={3}
            />
            {errors.description && <p className="form-error">{errors.description}</p>}
          </div>

          <div className="form-grid-3">
            <div className="form-group">
              <label className="form-label">Category</label>
              <input
                className={`form-input ${errors.category ? 'input-error' : ''}`}
                value={form.category}
                onChange={e => set('category', e.target.value)}
                list="categories-list"
                placeholder="e.g. Web Development"
              />
              <datalist id="categories-list">
                {allCategories.map(c => <option key={c} value={c} />)}
              </datalist>
              {errors.category && <p className="form-error">{errors.category}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Level</label>
              <select
                className="form-input form-select"
                value={form.level}
                onChange={e => set('level', e.target.value)}
              >
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Duration (hours)</label>
              <input
                type="number"
                min="1"
                className={`form-input ${errors.durationHours ? 'input-error' : ''}`}
                value={form.durationHours}
                onChange={e => set('durationHours', Number(e.target.value))}
              />
              {errors.durationHours && <p className="form-error">{errors.durationHours}</p>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Price (USD)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className={`form-input ${errors.price ? 'input-error' : ''}`}
                value={form.price}
                onChange={e => set('price', Number(e.target.value))}
              />
              {errors.price && <p className="form-error">{errors.price}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Image URL</label>
              <input
                className="form-input"
                value={form.imageUrl}
                onChange={e => set('imageUrl', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                className="toggle-input"
                checked={form.isPublished}
                onChange={e => set('isPublished', e.target.checked)}
              />
              <span className="toggle-track">
                <span className="toggle-thumb" />
              </span>
              <span className="toggle-text">
                {form.isPublished ? 'Published' : 'Draft'}
              </span>
            </label>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : (course ? 'Save changes' : 'Create course')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
