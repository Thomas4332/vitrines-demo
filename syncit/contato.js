'use strict';
const form = document.querySelector('#form');
const estado = document.querySelector('#estado');
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  estado.textContent = 'O formulário passou na validação. Nenhuma mensagem foi enviada nesta prévia.';
});
form.addEventListener('input', () => { estado.textContent = ''; });
form.querySelector('button').disabled = false;


const flutuante = document.querySelector('.whatsapp-flutuante');
const contato = document.querySelector('#contato');
const rodape = document.querySelector('footer');

if (flutuante && contato && rodape && 'IntersectionObserver' in window) {
  const visiveis = new Map([[contato, null], [rodape, null]]);
  const atualizarAtalho = () => {
    const ocultar = [...visiveis.values()].some((visivel) => visivel !== false);
    if (ocultar && document.activeElement === flutuante) return;
    flutuante.hidden = ocultar;
  };
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) visiveis.set(entrada.target, entrada.isIntersecting);
    atualizarAtalho();
  });
  observador.observe(contato);
  observador.observe(rodape);
  flutuante.addEventListener('blur', () => requestAnimationFrame(atualizarAtalho));
}
