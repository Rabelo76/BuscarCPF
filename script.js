function valor() {
    fetch("dados.json")
      .then(resposta => resposta.json())
      .then(banco => {
        let identificador = document.getElementById("valorDigitado").value.trim();
        let encontrado = false;
  
        banco.forEach(pessoa => {
          if (identificador == pessoa.cpf) {
            let linkSite = `<a href="${pessoa.link}" target="_blank">Visite o site</a>`;
  
            document.getElementById("imagem").innerHTML = pessoa.imagem;
            document.getElementById("nome").innerHTML = `<b>Nome:</b> ${pessoa.nome}`;
            document.getElementById("sobrenome").innerHTML = `<b>Sobrenome:</b> ${pessoa.sobrenome}`;
            document.getElementById("cidade").innerHTML = `<b>Cidade:</b> ${pessoa.cidade}`;
            document.getElementById("pais").innerHTML = `<b>País:</b> ${pessoa.pais}`;
            document.getElementById("link").innerHTML = linkSite;
  
            document.getElementById("erro").innerHTML = "";
            encontrado = true;
          }
        });
  
        if (!encontrado) {
          document.getElementById("erro").innerHTML = "❌ CPF não encontrado";
          document.getElementById("imagem").innerHTML = "";
          document.getElementById("nome").innerHTML = "";
          document.getElementById("sobrenome").innerHTML = "";
          document.getElementById("cidade").innerHTML = "";
          document.getElementById("pais").innerHTML = "";
          document.getElementById("link").innerHTML = "";
        }
      })
      .catch(erro => {
        console.error("Erro ao carregar JSON:", erro);
        document.getElementById("erro").innerHTML = "Erro ao carregar os dados.";
      });
  }
  