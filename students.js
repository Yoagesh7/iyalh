const campusForm = document.querySelector('#campus-form');
const campusStatus = document.querySelector('#campus-form-status');
document.querySelectorAll('[data-select]').forEach(link => {
  link.addEventListener('click', () => {
    const choice = campusForm?.querySelector(`input[name="path"][value="${link.dataset.select === 'club' ? 'Student Club' : 'Student Ambassador'}"]`);
    if (choice) choice.checked = true;
  });
});
const registrationEndpoint = 'https://docs.google.com/forms/d/e/1FAIpQLScAcWOiVgpHqNbjIVPpxASqLdDJHD14l1EAHruIp14N53eZ5g/formResponse';
const registrationFields = {name:'1206730729', email:'2050609727', college:'292911487', year:'542681172', path:'2107422093', about:'1959138514'};
campusForm?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!campusForm.reportValidity()) return;
  const button = campusForm.querySelector('[type="submit"]');
  if (button.disabled) return;
  const values = new FormData(campusForm);
  const body = new URLSearchParams();
  Object.entries(registrationFields).forEach(([field,id])=>body.set(`entry.${id}`, String(values.get(field) || '').trim()));
  button.disabled = true;
  campusStatus.textContent = 'Sending your application…';
  try {
    await fetch(registrationEndpoint, {method:'POST', mode:'no-cors', body, signal:AbortSignal.timeout(20000)});
    campusForm.classList.add('is-complete');
    campusForm.innerHTML = '<div class="registration-success-icon" aria-hidden="true">★</div><h3>Quest accepted!</h3><p>Your registration request was sent. Delivery cannot be verified automatically; contact iyalh4@gmail.com if you need to confirm receipt.</p><a class="button button-orange" href="#roadmap">Explore the roadmap ↗</a>';
  } catch (error) {
    campusStatus.textContent = 'We couldn’t confirm delivery. Your details are still here. Check your connection before trying again.';
    button.disabled = false;
  }
});
