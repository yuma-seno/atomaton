/**
 * What each of the machinery's labels is called unless `chain.labels` in config.yaml says
 * otherwise. The keys are the names `chain.labels` is read by.
 *
 * In `work/` so that both `record/`, which reads the labels, and the adapters, which write
 * them, can import it.
 */
export const DEFAULT_LABELS = {
  in_progress: "atomaton/in-progress",
  /** The complement of `in_progress`: the turn came back and a person holds it (#223). */
  waiting_for_person: "atomaton/waiting-for-person",
  /** Stopped, and the patrol will restart it by itself: nobody is asked to act. */
  waiting_for_retry: "atomaton/waiting-for-retry",
  sub_issue: "atomaton/sub-issue",
  launched: "atomaton/launched",
} as const;
