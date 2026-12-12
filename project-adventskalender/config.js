// Runtime configuration for the Advent calendar.
// All visible text is German; code and identifiers stay in English.

const CONFIG = {
  STORAGE_KEY: "adventskalender.progress.v1",
  TOTAL_DOORS: 24,
  // false: the calendar can be played through immediately (workshop/demo).
  // true: doors unlock on their December date (see README).
  DATE_LOCK_ENABLED: false,
};
