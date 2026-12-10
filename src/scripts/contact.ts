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

  const setStatus = (text: string) => {
    if (status) status.textContent = text;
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
      setStatus(failed.length === 1 ? '1 field needs fixing.' : `${failed.length} fields need fixing.`);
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
      setStatus('Your message is sent.');
    } catch {
      // A failure keeps everything typed.
      setStatus('The message could not be sent. Email me directly instead.');
    } finally {
      window.clearTimeout(sending);
      if (submit) {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
    }
  });
}
