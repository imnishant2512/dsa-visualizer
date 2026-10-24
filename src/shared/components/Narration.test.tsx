import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Narration } from './Narration';

afterEach(cleanup);

const SENTENCE = 'Compared a[1] and a[2].';
const liveness = () => screen.getByText(SENTENCE).parentElement?.getAttribute('aria-live');

describe('Narration', () => {
  it('announces politely by default', () => {
    render(<Narration tag="Step 3">{SENTENCE}</Narration>);
    expect(liveness()).toBe('polite');
  });

  it('stops announcing while muted, so playback does not flood a screen reader', () => {
    render(
      <Narration tag="Step 3" muted>
        {SENTENCE}
      </Narration>,
    );
    expect(liveness()).toBe('off');
  });
});
