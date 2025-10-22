import { create } from 'zustand';

interface ProgressState {
  // Overall progress
  overallProgress: number;
  
  // Page completion status
  completedPages: Set<string>;
  
  // Quiz scores
  quizScores: Record<string, number>;
  
  // Actions
  markPageCompleted: (pageId: string) => void;
  updateQuizScore: (quizId: string, score: number) => void;
  calculateOverallProgress: () => void;
  resetProgress: () => void;
  
  // Growth calculator history
  growthHistory: Array<{
    id: string;
    date: string;
    age: number;
    weight: number;
    height: number;
    category: string;
  }>;
  
  addGrowthRecord: (record: {
    age: number;
    weight: number;
    height: number;
    category: string;
  }) => void;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  overallProgress: 0,
  completedPages: new Set(),
  quizScores: {},
  growthHistory: [],
  
  markPageCompleted: (pageId: string) => {
    set((state) => {
      const newCompletedPages = new Set(state.completedPages);
      newCompletedPages.add(pageId);
      
      // Save to localStorage
      localStorage.setItem('completedPages', JSON.stringify(Array.from(newCompletedPages)));
      
      return {
        completedPages: newCompletedPages,
      };
    });
    
    get().calculateOverallProgress();
  },
  
  updateQuizScore: (quizId: string, score: number) => {
    set((state) => {
      const newQuizScores = { ...state.quizScores, [quizId]: score };
      
      // Save to localStorage
      localStorage.setItem('quizScores', JSON.stringify(newQuizScores));
      
      return {
        quizScores: newQuizScores,
      };
    });
    
    get().calculateOverallProgress();
  },
  
  calculateOverallProgress: () => {
    const state = get();
    const totalItems = 10; // 8 pages + 2 quizzes
    const completedItems = state.completedPages.size + Object.keys(state.quizScores).length;
    const progress = Math.round((completedItems / totalItems) * 100);
    
    set({ overallProgress: progress });
    localStorage.setItem('overallProgress', progress.toString());
  },
  
  resetProgress: () => {
    set({
      overallProgress: 0,
      completedPages: new Set(),
      quizScores: {},
      growthHistory: [],
    });
    
    // Clear localStorage
    localStorage.removeItem('completedPages');
    localStorage.removeItem('quizScores');
    localStorage.removeItem('overallProgress');
    localStorage.removeItem('growthHistory');
  },
  
  addGrowthRecord: (record) => {
    const newRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...record,
    };
    
    set((state) => {
      const newHistory = [...state.growthHistory, newRecord];
      
      // Save to localStorage
      localStorage.setItem('growthHistory', JSON.stringify(newHistory));
      
      return {
        growthHistory: newHistory,
      };
    });
  },
  
  // Initialize from localStorage on store creation
  ...(typeof window !== 'undefined' && {
    overallProgress: parseInt(localStorage.getItem('overallProgress') || '0'),
    completedPages: new Set(JSON.parse(localStorage.getItem('completedPages') || '[]')),
    quizScores: JSON.parse(localStorage.getItem('quizScores') || '{}'),
    growthHistory: JSON.parse(localStorage.getItem('growthHistory') || '[]'),
  }),
}));