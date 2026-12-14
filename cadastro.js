
const form = document.getElementById("formAluno");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    const aluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        curso: document.getElementById("curso").value,
        idade: document.getElementById("idade").value
    };

    alunos.push(aluno);

    localStorage.setItem("alunos", JSON.stringify(alunos));

    document.getElementById("mensagem").textContent = "Aluno cadastrado com sucesso!";

    form.reset();
});
