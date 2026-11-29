/**
 * Returns true when the user has an active text selection inside `element`,
 * preventing drag-to-copy gestures on clickable cards from triggering navigation.
 */
export function isSelectingInside(element) {
  if (typeof window === 'undefined' || !element) return false;
  const sel = window.getSelection();
  if (!sel || sel.toString().trim().length === 0) return false;
  return Boolean(
    (sel.anchorNode && element.contains(sel.anchorNode)) ||
    (sel.focusNode && element.contains(sel.focusNode))
  );
}
