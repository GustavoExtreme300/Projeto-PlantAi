const form = document.getElementById('form-contato');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputAssunto = document.getElementById('assunto');
const inputMensagem = document.getElementById('mensagem');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let valido = true;

    if (inputNome.value.trim() === '' || inputEmail.value.trim()) {
        valido == false
    }
});