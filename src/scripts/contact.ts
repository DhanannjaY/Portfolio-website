const MIN_INTERVAL_MS = 5000;

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
  const message = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
  const counter = form.querySelector<HTMLElement>('[data-char-count]');
  const submitLabel = submit?.textContent ?? 'Send message';
  let lastSubmit = 0;

  const setStatus = (text: string, state: 'idle' | 'success' | 'error') => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state;
  };

  message?.addEventListener('input', () => {
    if (counter) counter.textContent = `${message.value.length} / ${message.maxLength}`;
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (honeypot?.value || Date.now() - lastSubmit < MIN_INTERVAL_MS) return;

    lastSubmit = Date.now();
    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Sending…';
    }
    setStatus('', 'idle');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error('Request rejected');

      form.reset();
      if (counter && message) counter.textContent = `0 / ${message.maxLength}`;
      setStatus('Message sent.', 'success');
    } catch {
      setStatus('The message could not be sent. Email me directly instead.', 'error');
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
    }
  });
}

export function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy failed';
      }
      window.setTimeout(() => {
        button.textContent = label;
      }, 2000);
    });
  });
}
