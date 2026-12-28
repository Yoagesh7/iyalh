const campusForm = document.querySelector('#campus-form');
const campusStatus = document.querySelector('#campus-form-status');

document.querySelectorAll('[data-select]').forEach(link => {
  link.addEventListener('click', () => {
    const choice = campusForm?.querySelector(`input[name="path"][value="${link.dataset.select === 'club' ? 'Student Club' : 'Student Ambassador'}"]`);
    if (choice) choice.checked = true;
  });
});

campusForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!campusForm.reportValidity()) return;
  const data = new FormData(campusForm);
  const subject = `iyalh Campus application — ${data.get('path')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `College / university: ${data.get('college')}`,
    `Year of study: ${data.get('year')}`,
    `Applying for: ${data.get('path')}`,
    `About: ${data.get('about') || '(not provided)'}`
  ].join('\n');
  campusStatus.textContent = 'Opening your email app with the application details. Send the email to complete your application.';
  window.location.href = `mailto:iyalh4@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
