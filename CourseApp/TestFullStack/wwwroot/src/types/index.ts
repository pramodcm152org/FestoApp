export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  price: number;
  enrolledCount: number;
  rating: number;
  imageUrl: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseDto {
  title: string;
  description: string;
  instructor: string;
  category: string;
  level: string;
  durationHours: number;
  price: number;
  imageUrl: string;
  isPublished: boolean;
}

export interface UpdateCourseDto extends CreateCourseDto {}

export interface CourseStats {
  totalCourses: number;
  publishedCourses: number;
  totalEnrolled: number;
  averageRating: number;
}

export interface CourseFilters {
  search: string;
  category: string;
  level: string;
  published?: boolean;
  sortBy: string;
  sortDir: 'asc' | 'desc';
  page?: number;
  size?: number;
  limit?: number;
}
