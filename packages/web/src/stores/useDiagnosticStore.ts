import { create } from 'zustand';
import type { DiagnosticSession, DiagnosticAnswer, DiagnosticResult } from '@sectoria/shared';

interface DiagnosticStoreState {
  session: DiagnosticSession | null;
  result: DiagnosticResult | null;
  isGeneratingQuestions: boolean;

  setSession: (session: DiagnosticSession) => void;
  updateAnswer: (answer: DiagnosticAnswer) => void;
  setCurrentStep: (step: number) => void;
  setResult: (result: DiagnosticResult) => void;
  setGeneratingQuestions: (value: boolean) => void;
  resetDiagnostic: () => void;
}

export const useDiagnosticStore = create<DiagnosticStoreState>((set) => ({
  session: null,
  result: null,
  isGeneratingQuestions: false,

  setSession: (session) => set({ session }),

  updateAnswer: (answer) =>
    set((state) => {
      if (!state.session) return state;
      const existingIdx = state.session.answers.findIndex(
        (a) => a.questionId === answer.questionId
      );
      const answers =
        existingIdx >= 0
          ? state.session.answers.map((a, i) => (i === existingIdx ? answer : a))
          : [...state.session.answers, answer];
      return { session: { ...state.session, answers } };
    }),

  setCurrentStep: (step) =>
    set((state) => {
      if (!state.session) return state;
      return { session: { ...state.session, currentStep: step } };
    }),

  setResult: (result) => set({ result }),
  setGeneratingQuestions: (isGeneratingQuestions) => set({ isGeneratingQuestions }),
  resetDiagnostic: () => set({ session: null, result: null, isGeneratingQuestions: false }),
}));
