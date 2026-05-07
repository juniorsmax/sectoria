import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lead, PipelineStatus } from '@sectoria/shared';
import { generateId } from '@/utils';

interface LeadStoreState {
  leads: Lead[];
  selectedLeadId: string | null;

  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'notes'>) => Lead;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  updateLeadStatus: (id: string, status: PipelineStatus) => void;
  deleteLead: (id: string) => void;
  selectLead: (id: string | null) => void;
  getLeadById: (id: string) => Lead | undefined;
  getLeadsByStatus: (status: PipelineStatus) => Lead[];
}

export const useLeadStore = create<LeadStoreState>()(
  persist(
    (set, get) => ({
      leads: [],
      selectedLeadId: null,

      addLead: (leadData) => {
        const now = new Date().toISOString();
        const lead: Lead = {
          ...leadData,
          id: generateId(),
          notes: [],
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ leads: [lead, ...state.leads] }));
        return lead;
      },

      updateLead: (id, updates) =>
        set((state) => ({
          leads: state.leads.map((l) =>
            l.id === id ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l
          ),
        })),

      updateLeadStatus: (id, status) =>
        set((state) => ({
          leads: state.leads.map((l) =>
            l.id === id ? { ...l, status, updatedAt: new Date().toISOString() } : l
          ),
        })),

      deleteLead: (id) =>
        set((state) => ({
          leads: state.leads.filter((l) => l.id !== id),
          selectedLeadId: state.selectedLeadId === id ? null : state.selectedLeadId,
        })),

      selectLead: (selectedLeadId) => set({ selectedLeadId }),

      getLeadById: (id) => get().leads.find((l) => l.id === id),

      getLeadsByStatus: (status) =>
        get().leads.filter((l) => l.status === status),
    }),
    {
      name: 'sectoria-leads',
    }
  )
);
