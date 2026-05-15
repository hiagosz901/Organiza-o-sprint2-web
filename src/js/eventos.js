// lista com cores para o exemplo de click
var cores = ['#f9ca24', '#6ab04c', '#e17055', '#74b9ff', '#fd79a8'];
var indiceCor = 0;


// Chamada pelo botão Mudar Cor no HTML
function mudarCor() {
  var caixa = document.getElementById('caixa-cor');

  // Avança para a próxima cor da lista
  indiceCor = (indiceCor + 1) % cores.length;

  // Muda a cor de fundo do elemento diretamente pelo JS
  caixa.style.backgroundColor = cores[indiceCor];
  caixa.textContent = 'Cor: ' + cores[indiceCor];
}


// Chamada pelo oninput no HTML — dispara a cada tecla
function mostrarTexto() {
  var campo = document.getElementById('campo-texto');
  var saida = document.getElementById('saida-texto');

  // Copia o que foi digitado para a saída
  saida.textContent = campo.value;
}


// Chamada pelo onmouseover — mouse esta em cima 
function entrarMouse() {
  var caixa = document.getElementById('caixa-hover');
  caixa.style.backgroundColor = '#971d1d';
  caixa.textContent = 'Mouse está aqui! 🖱️';
}

// Chamada pelo onmouseout —  mouse sai de cima
function sairMouse() {
  var caixa = document.getElementById('caixa-hover');
  caixa.style.backgroundColor = '#d5e8f8';
  caixa.textContent = 'Passe o mouse aqui';
}


function adicionarItem() {
  var input = document.getElementById('novo-item');
  var lista = document.getElementById('lista-itens');

  var texto = input.value.trim(); // tira espaços

  // nao deixa add se tiver vazio
  if (texto === '') {
    alert('Digite um nome para o item!');
    return;
  }

  //  Cria um novo elemento (li)
  var li = document.createElement('li');

  // Cria um (span) com o texto
  var span = document.createElement('span');
  span.textContent = texto;

  // Cria o botão de
  var botaoRemover = document.createElement('button');
  botaoRemover.textContent = 'Remover';

  //  Quando clicar no botão remove 
  botaoRemover.onclick = function() {
    lista.removeChild(li);
  };

  //  Monta o (li) span + botão dentro dele
  li.appendChild(span);
  li.appendChild(botaoRemover);

  //  Adiciona o (li)na lista (ul)
  lista.appendChild(li);

  //  Limpa o campo de texto
  input.value = '';
}
