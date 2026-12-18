// The contact form: checked here first, then posted to Marc's prmpt CRM, where each request
// becomes a lead with a call-back task. prmpt runs the same checks again (the last word).
const FORM_URL = 'https://prmpt.apphero.tech/forms/wf__WRGfPgKnfdA4RW4NeacAjN0y4hGt3R2';

const form = document.getElementById('lead-form');
const sent = document.getElementById('sent');
const status = document.getElementById('form-status');
const button = form.querySelector('button[type="submit"]');
const $ = (id) => document.getElementById(id);

const show = (id, on, fields = []) => {
  $(id).hidden = !on;
  for (const f of fields) {
    f.setAttribute('aria-invalid', on ? 'true' : 'false');
    if (on) f.setAttribute('aria-describedby', id); else f.removeAttribute('aria-describedby');
  }
};

function check() {
  const name = $('name'), email = $('email'), phone = $('phone'), consent = $('consent');
  const okName = name.value.trim() !== '';
  const e = email.value.trim(), p = phone.value.trim();
  const okEmail = !e || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  const okPhone = p.replace(/\D/g, '').length >= 7;
  const okContact = okEmail && okPhone;
  show('name-error', !okName, [name]);
  $('contact-error').textContent = !p ? 'Please give a phone number.' : !okPhone ? 'Please check the phone number.' : 'Please check the email address.';
  show('contact-error', !okContact, [email, phone]);
  show('consent-error', !consent.checked, [consent]);
  const first = !okName ? name : !okContact ? (!okPhone ? phone : email) : !consent.checked ? consent : null;
  if (first) first.focus();
  return !first;
}

// Server field names to the page's error lines.
const FIELD_ERRORS = { name: ['name-error', 'name'], contact: ['contact-error', 'email'], email: ['contact-error', 'email'], phone: ['contact-error', 'phone'], phoneNeeded: ['contact-error', 'phone'], consent: ['consent-error', 'consent'] };

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = '';
  if (!check()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  data.consent = $('consent').checked;
  data.page = location.href;
  button.disabled = true;
  button.textContent = 'Sending';
  try {
    const res = await fetch(FORM_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.ok) {
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
      return;
    }
    const target = FIELD_ERRORS[body.field];
    if (target) {
      $(target[0]).textContent = body.error;
      show(target[0], true, [$(target[1])]);
      $(target[1]).focus();
    } else {
      status.textContent = res.status === 429 ? 'Too many requests in a minute. Wait a moment and send again.' : 'The request could not be sent. Check your connection and send again.';
    }
  } catch {
    status.textContent = 'The request could not be sent. Check your connection and send again.';
  } finally {
    button.disabled = false;
    button.textContent = 'Request a call';
  }
});
