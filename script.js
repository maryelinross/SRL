// BACK TO TOP
window.addEventListener('scroll', () => {
  document.getElementById('btt').classList.toggle('visible', window.scrollY > 400);
});

document.getElementById('btt').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// FORMULARIO
document.getElementById('btnSubmit').addEventListener('click', submitForm);

function submitForm() {
  const name  = document.getElementById('fname').value.trim();
  const phone = document.getElementById('ftel').value.trim();
  const tipo  = document.getElementById('ftipo').value;

  if (!name || !phone || !tipo) {
    alert('Por favor completa los campos obligatorios: Nombre, Teléfono y Tipo de préstamo.');
    return;
  }

  document.getElementById('successMsg').classList.add('show');

  ['fname','fced','ftel','ftipo','fmonto','fsector','fmsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  document.getElementById('successMsg').scrollIntoView({ behavior: 'smooth', block: 'center' });
}