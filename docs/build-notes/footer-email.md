# Build note: footer email copies, never opens mail

Source: Figma style guide v0.1, Components page (footer, and the `email-copied-frame` state below it). Decided by Vaughn 16 Dec 2026.

## Behavior

- The email address is the last item in the footer.
- Clicking it copies the address to the clipboard. It never uses `mailto:`.
- The link swaps to the "copied" state (the `email-copied-frame` design) for **4 seconds**, then reverts. (Vaughn changed this from 10s.)
- Clicking again while in the copied state restarts the 4s timer; it doesn't stack.

## Build requirements

1. **Element.** A `<button type="button">` styled as the footer link, not an `<a>`: it performs an action, it doesn't navigate. Keep the address as visible text so it can still be read and selected by hand.
2. **Copy.** `navigator.clipboard.writeText(address)`. Needs a secure context (https or localhost), which Vercel previews and production both are.
3. **Announcement.** A visually hidden `aria-live="polite"` region next to the button. On success, set its text to "Email address copied". Clear it when the state reverts, so a second copy announces again.
4. **Fallback when the clipboard write fails** (permission denied, older browser, non-secure context): don't show the copied state. Instead select the address text so the person can press Cmd/Ctrl+C, and announce "Press Command C to copy" (or Ctrl C, by platform). Never fail silently.
5. **No JS.** Without JavaScript the address is plain visible text, so it can still be read and copied.
6. **Reduced motion.** If the swap animates, honor `prefers-reduced-motion` (rebuild.css already shortens transitions globally).
7. **Tokens.** Use the footer's existing type and color tokens; the copied state uses `--color-text-success` only if the Figma frame does. Check the frame before building.

## Sketch

```ts
const btn = document.querySelector<HTMLButtonElement>('[data-copy-email]')!;
const live = document.querySelector<HTMLElement>('[data-copy-email-status]')!;
let timer: number | undefined;

btn.addEventListener('click', async () => {
  const address = btn.dataset.copyEmail!;
  try {
    await navigator.clipboard.writeText(address);
    btn.dataset.state = 'copied';
    live.textContent = 'Email address copied';
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.dataset.state = 'idle';
      live.textContent = '';
    }, 4000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(btn.querySelector('[data-address]')!);
    const sel = getSelection()!;
    sel.removeAllRanges();
    sel.addRange(range);
    live.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Press Command C to copy' : 'Press Control C to copy';
  }
});
```
