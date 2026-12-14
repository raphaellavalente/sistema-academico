
const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

const lista = document.getElementById("listaAlunos");
const mensagem = document.getElementById("semAlunos");

function mostrarAlunos() {
    const dados = JSON.parse(localStorage.getItem("alunos")) || [];

    lista.innerHTML = "";

    mensagem.textContent = dados.length === 0 ? "Nenhum aluno cadastrado." : "";

    dados.forEach(function(aluno, i) {
        lista.innerHTML += `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.email}</td>
                <td>${aluno.curso}</td>
                <td>${aluno.idade}</td>
                <td><button onclick="excluirAluno(${i})">Excluir</button></td>
            </tr>
        `;
    });
}

function excluirAluno(i) {
    const dados = JSON.parse(localStorage.getItem("alunos")) || [];

    dados.splice(i, 1);

    localStorage.setItem("alunos", JSON.stringify(dados));

    mostrarAlunos();
}

mostrarAlunos();
