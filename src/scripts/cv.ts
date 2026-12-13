function initCvPage(): void {
  const btns = document.querySelectorAll<HTMLButtonElement>('[data-cv-lang]');
  const sheets = document.querySelectorAll<HTMLElement>('[data-sheet]');
  const backLink = document.getElementById('cv-back') as HTMLAnchorElement | null;
  const printBtn = document.getElementById('cv-print');

  function setLang(lang: string | null): void {
    const l = lang === 'es' ? 'es' : 'en';
    document.documentElement.lang = l;
    document.title = l === 'es'
      ? 'Eduardo: Currículum Vitae (A4 Imprimible)'
      : 'Eduardo: Curriculum Vitae (A4 Printable)';
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cvLang === l)));
    sheets.forEach((s) => {
      s.hidden = s.dataset.sheet !== l;
    });
    if (backLink) {
      backLink.href = l === 'es' ? '/es/' : '/';
      backLink.textContent = l === 'es' ? '\u2190 Volver al portafolio' : '\u2190 Back to portfolio';
    }
    if (printBtn) {
      printBtn.textContent = l === 'es' ? 'Imprimir / Guardar PDF' : 'Print / Save PDF';
    }
  }

  btns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.cvLang ?? 'en')));
  printBtn?.addEventListener('click', () => window.print());

  if (new URLSearchParams(window.location.search).get('lang') === 'es') {
    setLang('es');
  }
}

initCvPage();
