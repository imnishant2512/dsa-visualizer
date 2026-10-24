import styles from './Narration.module.css';

export interface NarrationProps {
  /** Short mono prefix — "Step 412", "Ready", "Insert 7". */
  tag: string;
  /** One plain-English sentence about the step the cursor is on. */
  children: React.ReactNode;
  /**
   * A refusal is a request that could not be carried out — popping an empty
   * stack, inserting a duplicate key. It gets its own surface because an error
   * dressed as information reads as information; the previous build reported
   * failures in the same blue note as successes.
   */
  tone?: 'neutral' | 'refusal';
  /** While true, the region stops announcing. Set it from the page's `playing` state. */
  muted?: boolean;
}

/**
 * The running commentary above a visualization.
 *
 * This is the app's largest accessibility gap closed: a screen reader user got
 * nothing at all from a run before, because every piece of state lived in bar
 * heights and fill colours. The data was always there — steps carry their kind
 * and indices, and several domains already built `note` strings — it was only
 * never rendered as text.
 *
 * The region is `polite` while the run is still, and switched `off` while it
 * plays. During playback the sentence changes on every step, up to ~80 times a
 * second at the fastest preset, and a live region that fast either queues a
 * backlog of stale sentences or drops most of them: the listener hears noise,
 * not the step they stopped on. Muted during playback, the region speaks once
 * the run pauses, finishes or is stepped by hand, which is when the sentence
 * describes where the reader actually is. (The landing page's hero demo
 * avoids the problem the same way, by not being a live region at all.)
 */
export function Narration({ tag, children, tone = 'neutral', muted = false }: NarrationProps) {
  return (
    <div
      className={`${styles.line} ${tone === 'refusal' ? styles.refusal : ''}`}
      aria-live={muted ? 'off' : 'polite'}
    >
      <span className={styles.tag}>{tag}</span>
      <span className={styles.text}>{children}</span>
    </div>
  );
}
