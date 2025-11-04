document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('trialForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    form.reset();
    form.classList.remove('was-validated');
  });
});
