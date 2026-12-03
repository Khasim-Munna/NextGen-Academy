import { branchesData } from '../data/branchesData';

export const branchService = {
  async getAllBranches() {
    return new Promise((resolve) => setTimeout(() => resolve([...branchesData]), 50));
  },
  async getBranchById(id) {
    return new Promise((resolve) => {
      const branch = branchesData.find((b) => b.id.toLowerCase() === (id || '').toLowerCase());
      setTimeout(() => resolve(branch || null), 50);
    });
  }
};
