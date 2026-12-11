/**
 * Splits a catalogue capacity string into a headline figure and a small note.
 *   "215 kWh @ 0.5C"               → "215 kWh",   "Rated at 0.5C"
 *   "48 kWh (Scalable to 192 kWh)" → "48 kWh",    "Scalable to 192 kWh"
 *   "3,440 kWh (3.44 MWh @ 0.5C)"  → "3,440 kWh", "3.44 MWh, rated at 0.5C"
 * A bracketed part is only taken when the string ends with ")", so brackets
 * are never left half-open.
 */
export function splitCapacity(capacity: string): { main: string; note: string } {
  let main = capacity.trim();
  let extra = "";
  const paren = main.indexOf(" (");
  if (paren !== -1 && main.endsWith(")")) {
    extra = main.slice(paren + 2, -1).trim();
    main = main.slice(0, paren).trim();
  }

  let rating = "";
  const takeRating = (s: string) => {
    const at = s.indexOf(" @ ");
    if (at === -1) {
      return s;
    }
    rating = s.slice(at + 3).trim();
    return s.slice(0, at).trim();
  };
  main = takeRating(main);
  if (!rating) {
    extra = takeRating(extra);
  }

  const note = [extra, rating && `rated at ${rating}`].filter(Boolean).join(", ");
  return { main, note: note.charAt(0).toUpperCase() + note.slice(1) };
}
