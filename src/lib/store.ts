// tiny local store, everything is saved in the browser with localStorage
import { useSyncExternalStore } from "react";
import type { AppData, Collection, Settings } from "./types";
import { makeDemoData } from "./demo";

// bump the version if the data shape changes
const KEY = "student360:data:v2";

// defaults follow a 10 point grading scale
export const defaultSettings: Settings = {
  target: 75,
  gradeScale: [
    { grade: "O", min: 90, points: 10 },
    { grade: "A+", min: 80, points: 9 },
    { grade: "A", min: 70, points: 8 },
    { grade: "B+", min: 60, points: 7 },
    { grade: "B", min: 50, points: 6 },
    { grade: "C", min: 45, points: 5 },
    { grade: "P", min: 40, points: 4 },
    { grade: "F", min: 0, points: 0 },
  ],
  internalWeight: 40,
  endWeight: 60,
  semesters: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"],
  budget: 6000,
  focusMin: 25,
  breakMin: 5,
  weeklyGoal: 12,
  theme: "light",
};

// a fresh account with nothing in it
export const emptyData = (): AppData => ({
  subjects: [],
  slots: [],
  records: [],
  marks: [],
  tests: [],
  exams: [],
  assignments: [],
  study: [],
  expenses: [],
  events: [],
  settings: { ...defaultSettings },
});

// placeholder state used during server rendering
const SERVER = emptyData();
let state: AppData = SERVER;
let loaded = false;
const listeners = new Set<() => void>();

// read saved data once, on the client only
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...emptyData(), ...parsed, settings: { ...defaultSettings, ...parsed.settings } };
    } else {
      state = emptyData(); // first run: start with nothing
      persist();
    }
  } catch {
    state = emptyData();
  }
}
// write current state to localStorage
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full */
  }
}
// swap in new state, save it and tell subscribers
function set(next: AppData) {
  state = next;
  persist();
  listeners.forEach((l) => l());
}

// short random id for new records
export const uid = () =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

// all reads and writes go through here
export const store = {
  get: () => {
    load();
    return state;
  },
  // add a new item or replace the one with the same id
  upsert<C extends Collection>(c: C, item: AppData[C][number]) {
    const list = state[c] as { id: string }[];
    const exists = list.some((x) => x.id === (item as { id: string }).id);
    const next = exists
      ? list.map((x) => (x.id === (item as { id: string }).id ? item : x))
      : [...list, item];
    set({ ...state, [c]: next });
  },
  // delete an item by id
  remove(c: Collection, id: string) {
    set({ ...state, [c]: (state[c] as { id: string }[]).filter((x) => x.id !== id) });
  },
  // overwrite a whole collection
  replace(c: Collection, list: unknown[]) {
    set({ ...state, [c]: list });
  },
  // merge a partial settings update
  setSettings(p: Partial<Settings>) {
    set({ ...state, settings: { ...state.settings, ...p } });
  },
  // restore from a backup file
  importAll(d: AppData) {
    set({ ...emptyData(), ...d, settings: { ...defaultSettings, ...d.settings } });
  },
  // clear all data but keep settings
  reset() {
    set({ ...emptyData(), settings: state.settings });
  },
  // fill the app with sample data
  loadDemo() {
    set(makeDemoData(state.settings));
  },
};

// lets React listen for store changes
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

// hook that returns all data and re-renders on change
export function useData(): AppData {
  return useSyncExternalStore(subscribe, store.get, () => SERVER);
}
