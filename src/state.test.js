import test from 'node:test';
import assert from 'node:assert/strict';
import { cloneDefaultState, completePortion, incrementCounter, membersDone, undoPortion } from './state.js';

test('default state starts with a seven-person circle and six completed members', () => {
  const state = cloneDefaultState();
  assert.equal(state.completed, false);
  assert.equal(membersDone(state), 5);
  assert.equal(state.streak, 6);
});

test('completing a portion marks the reader done and increases streak once', () => {
  const state = cloneDefaultState();
  const completed = completePortion(state);
  assert.equal(completed.completed, true);
  assert.equal(completed.members.find((member) => member.id === 1).done, true);
  assert.equal(completed.streak, 7);
  assert.equal(completePortion(completed).streak, 7);
});

test('undoing a portion removes only the reader completion', () => {
  const state = completePortion(cloneDefaultState());
  const undone = undoPortion(state);
  assert.equal(undone.completed, false);
  assert.equal(undone.members.find((member) => member.id === 1).done, false);
  assert.equal(undone.members.find((member) => member.id === 2).done, true);
});

test('counter increments as a real state transition', () => {
  const state = cloneDefaultState();
  const next = incrementCounter(incrementCounter(state));
  assert.equal(next.counter, 2);
});
