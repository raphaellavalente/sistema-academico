
const form = document.getElementById("formLogin");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const erro = document.getElementById("mensagemErro");

    if (usuario === "admin" && senha === "1234") {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "dashboard.html";
    } else {
        erro.textContent = "Usuário ou senha incorretos!";
    }
});
