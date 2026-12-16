const MIN_INTERVAL_MS = 5000;

type Field = HTMLInputElement | HTMLTextAreaElement;

/** The reason a field failed, naming the field and what to type; empty when it passes. */
function reasonFor(field: Field): string {
  const v = field.validity;
  if (v.valid) return '';
  if (field.name === 'name') return 'Write your name, at least two letters.';
  if (field.name === 'email') return v.valueMissing ? 'Write your email address.' : 'Write an email address with an @, like name@example.com.';
  if (field.name === 'message') return v.valueMissing ? 'Write your message.' : 'Write a message of at least 10 characters.';
  return 'Check this field.';
}

/**
 * Contact form: checked on submit, each error under its own field,
 * the first failed field focused, one status line, and a sent line only after Web3Forms answers.
 */
export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
  const fields = [...form.querySelectorAll<Field>('input[required], textarea[required]')];
  const submitLabel = submit?.textContent ?? '';
  let lastSubmit = 0;

  const setStatus = (text: string, state: 'ok' | 'error' | '' = '') => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state;
  };

  // Failure: say so, and offer the same message as an email (EMAIL_ADDRESS from site.ts).
  const showFallback = () => {
    if (!status) return;
    const email = form.dataset.email ?? '';
    const data = new FormData(form);
    const body = `${data.get('message') ?? ''}\n\n${data.get('name') ?? ''}`;
    const href = `mailto:${email}?subject=${encodeURIComponent('Message from your portfolio')}&body=${encodeURIComponent(body)}`;
    status.textContent = 'The message could not be sent. ';
    const link = document.createElement('a');
    link.className = 'link';
    link.href = href;
    link.textContent = 'Send it by email instead';
    status.append(link);
    status.dataset.state = 'error';
  };

  const showError = (field: Field, reason: string) => {
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${field.id}"]`);
    if (slot) slot.textContent = reason;
    if (reason) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };

  // Once a field has failed, clear its error as soon as it is fixed.
  fields.forEach((field) =>
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) showError(field, '');
    }),
  );

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const failed = fields.filter((field) => {
      const reason = reasonFor(field);
      showError(field, reason);
      return reason !== '';
    });
    if (failed.length) {
      failed[0].focus();
      setStatus(failed.length === 1 ? '1 field needs fixing.' : `${failed.length} fields need fixing.`, 'error');
      return;
    }

    if (honeypot?.value || Date.now() - lastSubmit < MIN_INTERVAL_MS) return;
    lastSubmit = Date.now();

    if (submit) submit.disabled = true;
    const sending = window.setTimeout(() => setStatus('Sending'), 300);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error('Request rejected');

      form.reset();
      form.dataset.sent = '';
      setStatus('Your message is sent.', 'ok');
    } catch {
      // A failure keeps everything typed.
      showFallback();
    } finally {
      window.clearTimeout(sending);
      if (submit) {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
    }
  });
}

/** Copy buttons: [data-copy] holds the text; the label reads "Copied" for two seconds. */
export function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    const label = button.querySelector<HTMLElement>('[data-copy-label]');
    const status = button.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
    const idle = label?.textContent ?? 'Copy';
    let timer = 0;

    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
      } catch {
        // Clipboard access can be refused; the address stays on screen as a mail link.
        return;
      }
      if (label) label.textContent = 'Copied';
      if (status) status.textContent = 'Email address copied.';
      button.dataset.copied = '';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (label) label.textContent = idle;
        if (status) status.textContent = '';
        delete button.dataset.copied;
      }, 2000);
    });
  });
}
