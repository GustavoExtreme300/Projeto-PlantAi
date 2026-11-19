const form = document.getElementById('form-contato');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputAssunto = document.getElementById('assunto');
const inputMensagem = document.getElementById('mensagem');

window.addEventListener('DOMContentLoaded', () => { 
    const nomeSalvo = localStorage.getItem('formNome');
    const emailSalvo = localStorage.getItem('formEmail');
    const assuntoSalvo = localStorage.getItem('formAssunto');
    const msgSalva = localStorage.getItem('formMsg');

    if (nomeSalvo) {
        inputNome.value = nomeSalvo; 
        console.log("Nome recuperado:", nomeSalvo); 
    }
 
    if (emailSalvo) {
        inputEmail.value = emailSalvo; 
        console.log("Email recuperado:", emailSalvo); 
    }

    if (assuntoSalvo) {
        inputAssunto.value = assuntoSalvo; 
        console.log("Assunto recuperado:", assuntoSalvo); 
    }

    if (msgSalva) {
        inputMensagem.value = msgSalva; 
        console.log("Mensagem recuperada:", msgSalva); 
    }
});


inputNome.addEventListener('input', () => { 
    localStorage.setItem('formNome', inputNome.value); 
    console.log("Nome salvo no Storage:", inputNome.value); 
}); 

inputEmail.addEventListener('input', () => { 
    localStorage.setItem('formEmail', inputEmail.value); 
    console.log("Email salvo no Storage:", inputEmail.value); 
}); 

inputAssunto.addEventListener('input', () => { 
    localStorage.setItem('formAssunto', inputAssunto.value); 
    console.log("Assunto salvo no Storage:", inputAssunto.value); 
}); 

inputMensagem.addEventListener('input', () => { 
    localStorage.setItem('formMsg', inputMensagem.value); 
    console.log("Mensagem salva no Storage:", inputMensagem.value); 
});

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const erroNome = document.getElementById('erroNome');
    const erroEmail = document.getElementById('erroEmail');
    const erroAssunto = document.getElementById('erroAssunto');
    const erroMsg = document.getElementById('erroMsg');

    erroNome.innerText = '';
    erroEmail.innerText = '';
    erroAssunto.innerText = '';
    erroMsg.innerText = '';

    let valido = true;

    
    if (inputNome.value.trim() === '') {
        valido = false;
        erroNome.innerText = 'Por favor, insira seu nome.';
    }

    if (!inputEmail.value.trim() === '') {
        valido = false;
        erroEmail.innerText = 'Por favor, insira um e-mail.';
    }

    if (!inputAssunto.value.includes("@") && !inputEmail.value.includes(".")) {
        valido = false;
        erroEmail.innerText = 'Por favor, insira um e-mail válido.';
    }

    if (inputAssunto.value.trim() === '') {
        valido = false;
        erroAssunto.innerText = 'Por favor, insira o assunto da mensagem.';
    }

    if (inputMensagem.value.trim() === '') {
        valido = false;
        erroMsg.innerText = 'Por favor, escreva sua mensagem.';
    }

    if (valido) {
        alert("Formulário enviado com sucesso! Os dados foram mantidos no Storage."); 
        console.log("Formulário enviado. Dados mantidos no Storage.");
    }
});

form.addEventListener('reset', function (event) {
    localStorage.removeItem('formNome'); 
    localStorage.removeItem('formEmail'); 
    localStorage.removeItem('formAssunto'); 
    localStorage.removeItem('formMsg'); 

    erroNome.innerText = '';
    erroEmail.innerText = '';
    erroAssunto.innerText = '';
    erroMsg.innerText = '';

    alert("Dados limpos do Storage e do formulário!"); 
    console.log("Dados limpos manualmente pelo usuário.");
});