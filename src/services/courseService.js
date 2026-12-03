import { coursesData } from '../data/coursesData';
import { apiClient } from './apiClient';

async function fromBackend(pathFn, fallback) {
  try {
    const response = await pathFn();
    return response.data;
  } catch {
    return fallback();
  }
}

export const courseService = {
  async getAllCourses() {
    return fromBackend(() => apiClient.getCourses(), () => [...coursesData]);
  },
  async getCourseById(id) {
    return fromBackend(() => apiClient.getCourse(id), () => coursesData.find((c) => c.id === id) || null);
  },
  async getCoursesByCategory(category) {
    if (!category || category === 'all') return this.getAllCourses();
    return fromBackend(
      () => apiClient.getCourses(`category=${encodeURIComponent(category)}`),
      () => coursesData.filter((c) => c.category.toLowerCase() === category.toLowerCase())
    );
  },
  async searchCourses(query) {
    if (!query) return this.getAllCourses();
    return fromBackend(
      () => apiClient.getCourses(`q=${encodeURIComponent(query)}`),
      () => {
        const lower = query.toLowerCase();
        return coursesData.filter((c) =>
          c.title.toLowerCase().includes(lower) ||
          c.shortDesc.toLowerCase().includes(lower) ||
          c.tags.some((t) => t.toLowerCase().includes(lower))
        );
      }
    );
  }
};
