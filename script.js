const form = document.querySelector('#consult-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Đã gửi yêu cầu ✓';
  status.textContent = 'Cảm ơn bạn! Đây là form minh họa, dữ liệu chưa được lưu.';

  form.reset();
});
