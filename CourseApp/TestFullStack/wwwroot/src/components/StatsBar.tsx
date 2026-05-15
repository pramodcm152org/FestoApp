import React from 'react';
import { CourseStats } from '../types';

interface Props {
  stats: CourseStats | null;
  loading: boolean;
}

export const StatsBar: React.FC<Props> = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="stats-bar">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="stat-card skeleton" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const items = [
    {
      label: 'Total courses',
      value: stats.totalCourses.toString(),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
      ),
    },
    {
      label: 'Published',
      value: stats.publishedCourses.toString(),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="20 6 9 17 4 12"/></svg>
      ),
    },
    {
      label: 'Total enrolled',
      value: stats.totalEnrolled.toLocaleString(),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      ),
    },
    {
      label: 'Avg rating',
      value: stats.averageRating.toFixed(1),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      ),
    },
  ];

  return (
    <div className="stats-bar">
      {items.map(item => (
        <div key={item.label} className="stat-card">
          <div className="stat-icon">{item.icon}</div>
          <div className="stat-content">
            <p className="stat-value">{item.value}</p>
            <p className="stat-label">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
