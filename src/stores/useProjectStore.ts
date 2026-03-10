import { create } from 'zustand';
import { Project } from '@/types';
import { mockProject } from '@/data/mockData';

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  setCurrentProject: (project: Project) => void;
  setTargetMargin: (margin: number) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [mockProject],
  currentProject: null,
  setCurrentProject: (project) => set({ currentProject: project }),
  setTargetMargin: (margin) =>
    set((state) => ({
      currentProject: state.currentProject
        ? { ...state.currentProject, targetMargin: margin }
        : null,
    })),
}));
