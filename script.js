
/* -----------------Login-----------------------*/
function entrar() {
    const usuario = document.getElementById("user").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "isa" && senha === "123") {
        window.location.href = "Portifolio.html"; 
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

/* ----------------!Login!----------------------*/


