const lista = document.getElementById('lista-personagens')

fetch('https://rickandmortyapi.com/api/character/?page=19')
    .then(function(resposta) {
        return resposta.json()
    })
    .then(function(dados) {

        const personagens = dados.results

        personagens.forEach(function(personagem) {


            let status = personagem.status
            if (status === 'Alive') status = 'Vivo'
            if (status === 'Dead')  status = 'Morto'

            let especie = personagem.species
            if (especie === 'Human') especie = 'Humano'

            const card = document.createElement('div')
            card.classList.add('card')

            card.innerHTML = `
                <img src="${personagem.image}" alt="${personagem.name}">
                <div class="card-info">
                    <h3>${personagem.name}</h3>
                    <p>⚡ ${status}</p>
                    <p>😊 ${especie}</p>
                    <p>📍 ${personagem.location.name}</p>
                </div>
            `

            lista.appendChild(card)
        })
    })
