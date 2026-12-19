// Blobs-Wiki: nur der Schrittregler. Nichts wird gespeichert, nichts gesendet.
'use strict';
for (const feld of document.querySelectorAll('.regler')) {
  const regler = feld.querySelector('input');
  const zahl = feld.querySelector('output');
  const lohn = [...feld.querySelectorAll('[data-ab]')];
  const form = new Intl.NumberFormat(document.documentElement.lang);
  const zeige = () => {
    const schritte = Number(regler.value);
    zahl.textContent = feld.dataset.text.replace('#', form.format(schritte));
    for (const l of lohn) l.classList.toggle('da', schritte >= Number(l.dataset.ab));
  };
  regler.addEventListener('input', zeige);
  zeige();
}
