/**
 * Copy-to-clipboard for the contact email. Progressive enhancement: the
 * button is rendered `hidden` and only revealed when the Clipboard API exists.
 */
const TOAST_MS = 2000;

export function initCopyEmail(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  const toast = document.querySelector<HTMLElement>('[data-copy-toast]');
  if (!button || !toast || !navigator.clipboard) return;

  const email = button.dataset.copyEmail ?? '';
  const copiedLabel = button.dataset.copiedLabel ?? 'Copied';
  let timer: number | undefined;

  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = copiedLabel;
    } catch {
      toast.textContent = 'Copy failed. Select the address above instead.';
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (toast.textContent = ''), TOAST_MS);
  });
}
