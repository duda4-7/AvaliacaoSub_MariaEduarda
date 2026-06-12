function mostrarDadosForm(event){
    event.preventDefault();
    let nome = document.getElementById("nome").value; 
    let email = document.getElementById("email").value; 
    let telefone = document.getElementById("telefone").value;
    let mensagem = document.getElementById("mensagem").value;
    let ondeconheceu = document.getElementById("ondeconheceu");
    let opcaoSelecionada = ondeconheceu.options[ondeconheceu.selectedIndex].text;
    
    let dtnascimento = document.getElementById("nascimento").value;
    let dataFormatada = "";
    if (dtnascimento) {
        let partes = dtnascimento.split("-");
        let data = new Date(partes[0], partes[1] - 1, partes[2]);
        dataFormatada = data.toLocaleDateString("pt-BR");
    }
    let desejaNovidades = document.getElementById("novidades").checked;
    let novidadesTexto = desejaNovidades ? "Sim" : "Não";
    document.getElementById("pnome").innerText = "Nome: " + nome;
    document.getElementById("pemail").innerText = "E-mail: " + email;
    document.getElementById("ptelefone").innerText = "Telefone: " + telefone;
    document.getElementById("pdata").innerText = "Data de nascimento: " + dataFormatada;
    document.getElementById("pondeconheceu").innerText = "Onde nos conheceu: " + opcaoSelecionada;
    document.getElementById("pmensagem").innerText = "Mensagem: " + mensagem;
    document.getElementById("pnovidades").innerText = "Deseja receber novidades: " + novidadesTexto;
    document.getElementById("blococonfirmacao").style.display = "block";
}
function finalizarCadastro(){
    alert("Dados confirmados com sucesso!");
    limparDados();
    document.querySelector(".formulariocontato").reset();
}

function limparDados() {
    document.getElementById("pnome").innerText = "";
    document.getElementById("pemail").innerText = "";
    document.getElementById("ptelefone").innerText = "";
    document.getElementById("pdata").innerText = "";
    document.getElementById("pondeconheceu").innerText = "";
    document.getElementById("pmensagem").innerText = "";
    document.getElementById("pnovidades").innerText = "";
    
    document.getElementById("blococonfirmacao").style.display = "none";
}