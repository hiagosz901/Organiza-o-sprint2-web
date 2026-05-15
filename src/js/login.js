function validarLogin() {

  // Pega o valor digitado nos campos pelo ID do elemento
  var email = document.getElementById('email').value;
  var senha = document.getElementById('senha').value;

  //onde mostrae a msg 
  var msg = document.getElementById('msg-login');

  

  // confere se nao a campos vazios
  if (email === '' || senha === '') {
    msg.textContent = '⚠️ Preencha todos os campos!';
    msg.style.color = 'orange';
    return; // Para aqui — não executa o resto
  }

  // valida o email
  if (!email.includes('@') || !email.includes('.')) {
    msg.textContent = '❌ Email inválido!';
    msg.style.color = 'red';
    return;
  }

  // valida se o email tem 6 digitos 
  if (senha.length < 6) {
    msg.textContent = '❌ Senha deve ter pelo menos 6 caracteres!';
    msg.style.color = 'red';
    return;
  }

  // valida se esta tudo ok
  msg.textContent = '✅ Login realizado com sucesso!';
  msg.style.color = 'green';

  // confirmação
  alert('Bem-vindo, ' + email + '!');
}
