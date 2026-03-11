/**
 * Formats a match minute value into display format.
 *
 * Handles regular minutes (0-89) with a trailing prime symbol,
 * and extra time (90+) as "90+X'" format.
 *
 * @param minute - The minute value from a match event, or undefined for no event minute.
 * @returns Formatted time string (e.g., "45'", "90+3'") or empty string if minute is undefined.
 *
 * @example
 * formatMatchTime(45)        // "45'"
 * formatMatchTime(93)        // "90+3'"
 * formatMatchTime(90)        // "90+0'"
 * formatMatchTime(undefined) // ""
 */
export function formatMatchTime(minute: number | undefined): string {
  if (minute === undefined) return ''
  if (minute >= 90) return `90+${minute - 90}'`
  return `${minute}'`
}
