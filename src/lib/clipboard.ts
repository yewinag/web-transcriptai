/** Copies text to the clipboard. Returns false when the browser refuses (no permission or no clipboard API). */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The caller shows a "failed" state, so the failure is visible to the user.
    return false;
  }
}
