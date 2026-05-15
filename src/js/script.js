
// Esta função recebe o id da seção
function mostrarSecao(idSecao) {

  // Pega todos os elementos com a class secao
  var todasSecoes = document.querySelectorAll('.secao');

  //  esconde todas as classes
  todasSecoes.forEach(function(secao) {
    secao.classList.remove('ativa');
  });

  // mostra a class escolhida 
  document.getElementById(idSecao).classList.add('ativa');
}