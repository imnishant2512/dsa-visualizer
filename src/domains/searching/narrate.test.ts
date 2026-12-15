import { describe, expect, it } from 'vitest';
import { narrateSearchStep } from './narrate';
import type { SearchState } from './types';

const state = (note: string | null): SearchState => ({
  values: [1, 3, 5, 7, 9],
  lo: 0,
  hi: 4,
  probed: [],
  foundIndex: null,
  exhausted: false,
  note,
});

describe('narrateSearchStep', () => {
  it('carries a standing note on the sentences after the step that set it', () => {
    expect(narrateSearchStep({ kind: 'probe', index: 2 }, state('block size = 2'), 7)).toBe(
      'Read a[2] (5). (block size = 2)',
    );
  });

  it('says the note once, on its own step, not twice', () => {
    const step = { kind: 'note', note: 'block size = 2', prevNote: null } as const;
    expect(narrateSearchStep(step, state('block size = 2'), 7)).toBe('block size = 2');
  });

  it('adds nothing when there is no note', () => {
    expect(narrateSearchStep({ kind: 'probe', index: 2 }, state(null), 7)).toBe('Read a[2] (5).');
  });
});
