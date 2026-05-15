var imagens = [
  './src/assets/img/mine1.png',
  './src/assets/img/mine3.png',
  './src/assets/img/caraaleatorio.png',
  './src/assets/img/solo.png',
  './src/assets/img/tanjiro.png'
];

// Índice da imagem atual 
var indiceAtual = 0;

// Função que atualiza a imagem 
function atualizarSlide() {
  var imgElemento = document.getElementById('img-slide');
  var contador    = document.getElementById('contador-slide');

  // Troca o src da imagem pelo da posição atual
  imgElemento.src = imagens[indiceAtual];

  
  contador.textContent = (indiceAtual + 1) + ' / ' + imagens.length;
}

//  próxima imagem
function proximoSlide() {
  indiceAtual = indiceAtual + 1;

  // Se passou da última, volta para a primeira 
  if (indiceAtual >= imagens.length) {
    indiceAtual = 0;
  }

  atualizarSlide();
}

// Volta a imagem 
function anteriorSlide() {
  indiceAtual = indiceAtual - 1;

  // Se passou da primeira, vai para a última
  if (indiceAtual < 0) {
    indiceAtual = imagens.length - 1;
  }

  atualizarSlide();
}

//  prompt e alert
function pedirNome() {
  //  abre uma janela pedindo texto ao usuário
  var nome = prompt('Qual é o seu nome?');

  if (nome !== null && nome !== '') {
    // exibe uma janela de aviso
    alert('Olá, ' + nome + '! Seja bem-vindo à galeria!');
  } else {
    alert('Você não digitou um nome.');
  }
}

//  o slide quando a página carrega
atualizarSlide();
