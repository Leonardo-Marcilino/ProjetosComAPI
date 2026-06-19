function buscarPokemon() {
  var numero = Math.floor(Math.random() * 898) + 1;

  fetch("https://pokeapi.co/api/v2/pokemon/" + numero)
    .then(function(resposta) {
      return resposta.json();
    })
    .then(function(dados) {
      document.getElementById("imagem").src = dados.sprites.front_default;
      document.getElementById("nome").textContent = dados.name;
      document.getElementById("numero").textContent = "nº " + String(dados.id).padStart(3, "0");
      document.getElementById("tipo").textContent = dados.types[0].type.name;
    });
}

buscarPokemon();
