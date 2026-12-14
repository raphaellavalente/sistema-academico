
const usuario = localStorage.getItem("usuarioLogado");

if (!usuario) {
    window.location.href = "index.html";
}

const boasVindas = document.getElementById("boasVindas");

if (boasVindas) {
    boasVindas.textContent = "Olá, " + usuario;
}

const total = document.getElementById("totalAlunos");

if (total) {
    const alunos = JSON.parse(localStorage.getItem("alunos")) || [];
    total.textContent = alunos.length;
}

const botao = document.getElementById("btnSair");

if (botao) {
    botao.addEventListener("click", function() {
        localStorage.removeItem("usuarioLogado");
        window.location.href = "index.html";
    });
}
