import { create } from 'zustand';
import { mockGroups } from '../data/mockData';

export const useStore = create((set) => ({
  // Global Timeframe Options: '1 Hari', '7 Hari', '1 Bulan', '6 Bulan', 'All'
  globalTimeframe: '1 Bulan',
  setGlobalTimeframe: (timeframe) => set({ globalTimeframe: timeframe }),

  // Settings: Hak Ambil CS (%)
  hakAmbilSettings: {
    intensif: 0.7, // 70% from Omzet
    maaliyah: 0.5, // 50% from Intensif
    thp: 0.5,      // 50% from Intensif
    yayasan: 0.3,  // 30% from Omzet (or 1 - intensif)
  },
  updateHakAmbilSettings: (newSettings) => set((state) => ({
    hakAmbilSettings: { ...state.hakAmbilSettings, ...newSettings }
  })),

  // Double Check mode:
  // ON  (true)  — All WA chats go to Staging/Inbox for manual verification before hitting Dashboard
  // OFF (false) — Bypass verification; WA data is calculated in real-time directly to Dashboard
  doubleCheck: true,
  setDoubleCheck: (value) => set({ doubleCheck: value }),

  // Groups Configuration
  groups: mockGroups,
  
  updateGroup: (id, newGroupData) => set((state) => ({
    groups: state.groups.map(g => g.id === id ? { ...g, ...newGroupData } : g)
  })),

  addGroup: (newGroup) => set((state) => ({
    groups: [...state.groups, { ...newGroup, id: Date.now() }]
  })),
}));
