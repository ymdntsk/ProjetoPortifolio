/* -----------------Login-----------------------*/
function entrar() {
    const usuario = document.getElementById("user").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "Portifolio" && senha === "123") {
        window.location.href = "turmas.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
}
/* ----------------!Login!----------------------*/


/* -------------Cadastrar Aluno-----------------*/
function cadastrarAluno() {
    const nome = document.getElementById("nome").value;
    const sobre = document.getElementById("sobre").value;
    const area = document.getElementById("areaDeAtuacao").value;
    const experiencia = document.getElementById("experiencia").value;
    const tecnologia = document.getElementById("tecnologia").value;
    const habilidades = document.getElementById("habilidadesCertificados").value;
    const ferramentas = document.getElementById("ferramentas").value;
    const selectTurma = document.getElementById("turmaId");
    const turma = selectTurma.options[selectTurma.selectedIndex].text;

    alert(
        "Aluno cadastrado com sucesso!\n\n" +
        "Nome: " + nome + "\n" +
        "Sobre: " + sobre + "\n" +
        "Área de atuação: " + area + "\n" +
        "Experiência: " + experiencia + "\n" +
        "Tecnologias: " + tecnologia + "\n" +
        "Habilidades e certificados: " + habilidades + "\n" +
        "Ferramentas: " + ferramentas + "\n" +
        "Turma: " + turma
    );

    window.location.href = "alunos.html";
}
/* ------------!Cadastrar Aluno!----------------*/


/* ------------Cadastrar Projeto----------------*/
function cadastrarProjeto() {
    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const tecnologias = document.getElementById("tecnologias").value;
    const link = document.getElementById("link").value;
    const imagemVideo = document.getElementById("imagemVideo").value;

    alert(
        "Projeto cadastrado com sucesso!\n\n" +
        "Título: " + titulo + "\n" +
        "Descrição: " + descricao + "\n" +
        "Tecnologias: " + tecnologias + "\n" +
        "Link de acesso: " + link + "\n" +
        "Imagem ou vídeo: " + imagemVideo
    );

    window.location.href = "alunos.html";
}
/* -----------!Cadastrar Projeto!---------------*/


/* -------------Cadastrar Turma-----------------*/
function cadastrarTurma() {
    const nome = document.getElementById("nome").value;

    alert(
        "Turma cadastrada com sucesso!\n\n" +
        "Nome da turma: " + nome
    );

    window.location.href = "turmas.html";
}
/* ------------!Cadastrar Turma!----------------*/