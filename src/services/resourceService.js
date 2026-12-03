import { resourcesData } from '../data/resourcesData';

export const resourceService = {
  async getNotes() {
    return new Promise((resolve) => setTimeout(() => resolve([...resourcesData.notes]), 50));
  },
  async getResearchPapers() {
    return new Promise((resolve) => setTimeout(() => resolve([...resourcesData.researchPapers]), 50));
  },
  async getPracticeTests() {
    return new Promise((resolve) => setTimeout(() => resolve([...resourcesData.practiceTests]), 50));
  },
  async searchResources(query, category = 'all') {
    return new Promise((resolve) => {
      const lower = (query || '').toLowerCase();
      let notes = resourcesData.notes;
      let papers = resourcesData.researchPapers;
      let tests = resourcesData.practiceTests;

      if (lower) {
        notes = notes.filter(
          (n) =>
            n.title.toLowerCase().includes(lower) ||
            n.branch.toLowerCase().includes(lower) ||
            n.tags.some((t) => t.toLowerCase().includes(lower))
        );
        papers = papers.filter(
          (p) =>
            p.title.toLowerCase().includes(lower) ||
            p.field.toLowerCase().includes(lower) ||
            p.tags.some((t) => t.toLowerCase().includes(lower))
        );
        tests = tests.filter((t) => t.title.toLowerCase().includes(lower));
      }

      if (category === 'notes') return resolve({ notes, papers: [], tests: [] });
      if (category === 'research-papers') return resolve({ notes: [], papers, tests: [] });
      if (category === 'practice-tests') return resolve({ notes: [], papers: [], tests });

      resolve({ notes, papers, tests });
    });
  }
};
