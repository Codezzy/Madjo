export const INTERESTS = [
  "Music lessons",
  "Buying an instrument",
  "Jazz library",
  "Studio consulting",
  "Something else",
] as const;

export type Interest = (typeof INTERESTS)[number];

/** Fired by InterestLink so the contact form can preselect a topic. */
export const INTEREST_EVENT = "madjo:interest";
