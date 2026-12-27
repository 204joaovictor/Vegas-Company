// Roda antes da primeira pintura: decide se a abertura aparece, para não piscar a página.
// Ela recebe quem entra no site pelo início: uma vez por sessão, nunca com movimento reduzido.
// Quem entra por uma página interna já está no site e não a vê depois. Para rever: /?abertura
// Também cuida de encerrar, porque precisa funcionar antes de a animação carregar.
(function () {
  var raiz = document.documentElement;
  var rever = new URLSearchParams(location.search).has('abertura');
  var vista = false;
  try {
    vista = sessionStorage.getItem('vegas-abertura') === 'vista';
    sessionStorage.setItem('vegas-abertura', 'vista');
  } catch (e) { /* armazenamento bloqueado: mostra a abertura normalmente */ }
  if (raiz.dataset.pagina !== 'inicio' || (vista && !rever)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  raiz.classList.add('com-abertura');

  function encerrar() {
    raiz.classList.remove('com-abertura', 'fechada');
    var abertura = document.getElementById('abertura');
    if (abertura) abertura.remove();
    removeEventListener('abertura:fim', encerrar);
    removeEventListener('wheel', encerrar);
    removeEventListener('touchmove', encerrar);
    removeEventListener('click', aoClicar);
    removeEventListener('keydown', aoTeclar);
  }
  // Vale o botão ou qualquer ponto da tela.
  function aoClicar(evento) {
    if (evento.target.closest('#abertura')) encerrar();
  }
  function aoTeclar(evento) {
    if (/^(Shift|Control|Alt|Meta)$/.test(evento.key)) return;
    var noBotao = evento.target.closest && evento.target.closest('#abertura');
    if (noBotao && (evento.key === ' ' || evento.key === 'Enter')) return; // vira clique
    // A tecla só pula a abertura; não rola a página que aparece embaixo.
    if (/^( |PageDown|PageUp|End|Home|Arrow.*)$/.test(evento.key)) evento.preventDefault();
    encerrar();
  }
  addEventListener('abertura:fim', encerrar);
  addEventListener('wheel', encerrar, { passive: true });
  addEventListener('touchmove', encerrar, { passive: true });
  addEventListener('click', aoClicar);
  addEventListener('keydown', aoTeclar);

  // Rede lenta: se a animação não começou em 2 s, mostra a página em vez de uma tela vazia.
  setTimeout(function () { if (!raiz.classList.contains('fechada')) encerrar(); }, 2000);
  setTimeout(encerrar, 6000);
})();
