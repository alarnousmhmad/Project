import { defaultState } from './data.js';

export function cloneDefaultState() {
  return { ...defaultState, members: defaultState.members.map((member) => ({ ...member })), activeRoute:'/' };
}

export function loadState(storage = globalThis.localStorage) {
  if (!storage) return cloneDefaultState();
  try {
    const saved = storage.getItem('sanad-demo-state-v1');
    if (!saved) return cloneDefaultState();
    const parsed = JSON.parse(saved);
    return { ...cloneDefaultState(), ...parsed, members: Array.isArray(parsed.members) ? parsed.members : cloneDefaultState().members };
  } catch { return cloneDefaultState(); }
}

export function saveState(state, storage = globalThis.localStorage) { if (storage) storage.setItem('sanad-demo-state-v1', JSON.stringify(state)); }
export function completePortion(state) { return { ...state, completed:true, streak:state.completed ? state.streak : state.streak + 1, members:state.members.map((member) => member.id === 1 ? { ...member, done:true } : member) }; }
export function undoPortion(state) { return { ...state, completed:false, members:state.members.map((member) => member.id === 1 ? { ...member, done:false } : member) }; }
export function incrementCounter(state) { return { ...state, counter:state.counter + 1 }; }
export function resetCounter(state) { return { ...state, counter:0 }; }
export function membersDone(state) { return state.members.filter((member) => member.done).length; }
