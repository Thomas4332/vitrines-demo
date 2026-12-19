'use strict';
const form = document.querySelector('#form');
const estado = document.querySelector('#estado');
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  estado.textContent = 'O formulário passou na validação. Nenhuma mensagem foi enviada nesta prévia.';
});
form.addEventListener('input', () => { estado.textContent = ''; });
form.querySelector('button').disabled = false;
